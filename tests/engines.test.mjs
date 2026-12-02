import test from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const ROOT = path.resolve(import.meta.dirname, '..');
const { DECK, getSpreadById } = require(path.join(ROOT, 'js', 'data', 'deck-registry.js'));
const Engine = require(path.join(ROOT, 'js', 'tarot-engine.js'));
const Cosmic = require(path.join(ROOT, 'js', 'cosmic-utils.js'));

test('cryptoShuffle preserves all 78 cards without duplicates across 200 runs', () => {
  for (let i = 0; i < 200; i++) {
    const shuffled = Engine.cryptoShuffle(DECK);
    assert.equal(shuffled.length, 78);
    const ids = new Set(shuffled.map((c) => c.id));
    assert.equal(ids.size, 78);
  }
});

test('Mode 1 (Fan Draw) picks 3 unique cards and enforces One-Card Clarifier limit', () => {
  const session = Engine.createFanSession(DECK, 'timeline', true);
  assert.equal(session.fanSlots.length, 78);

  const c1 = Engine.pickFanCard(session, 5);
  const c2 = Engine.pickFanCard(session, 24);
  const c3 = Engine.pickFanCard(session, 70);
  assert.ok(c1 && c2 && c3);
  assert.equal(session.drawn.length, 3);
  assert.equal(session.remainingDeck.length, 75);

  const ids = new Set(session.drawn.map((x) => x.card.id));
  assert.equal(ids.size, 3);

  // Picking a 4th card from the fan must be rejected
  assert.equal(Engine.pickFanCard(session, 10), null);

  const cl = Engine.drawClarifierCard(session, 1);
  assert.ok(cl);
  assert.equal(cl.targetSlot, 1);
  assert.ok(!ids.has(cl.card.id), 'Clarifier must not duplicate any main card');
  assert.equal(Engine.drawClarifierCard(session, 0), null, 'Second clarifier must be rejected');

  const shadow = Engine.revealShadowCard(session);
  assert.ok(shadow);
  assert.ok(!ids.has(shadow.card.id), 'Shadow card must not duplicate main cards');
  assert.notEqual(shadow.card.id, cl.card.id, 'Shadow card must not duplicate clarifier');
  assert.equal(Engine.revealShadowCard(session), null, 'Second shadow card must be rejected');
});

test('cutDeck preserves all 78 cards cleanly without loss or duplicates', () => {
  const cut = Engine.cutDeck(DECK, 0.42);
  assert.equal(cut.length, 78);
  assert.equal(new Set(cut.map((c) => c.id)).size, 78);
  assert.notEqual(cut[0].id, DECK[0].id);

  // preserveOrder keeps the cut deck sequence intact for Mode 1 & Mode 2
  const fanSession = Engine.createFanSession(cut, 'timeline', false, null, true);
  assert.equal(fanSession.fanSlots[0].card.id, cut[0].id);
  const pileSession = Engine.createPileSession(cut, 'timeline', false, null, true);
  assert.equal(pileSession.piles[0][0].card.id, cut[0].id);
});

test('Mode 2 (3 Piles) splits into 3 disjoint piles (9 unique cards) + valid Clarifier', () => {
  const session = Engine.createPileSession(DECK, 'guidance', true);
  assert.equal(session.piles.length, 3);
  assert.equal(session.remainingDeck.length, 69);

  const allNine = new Set();
  for (const pile of session.piles) {
    assert.equal(pile.length, 3);
    for (const item of pile) allNine.add(item.card.id);
  }
  assert.equal(allNine.size, 9);

  const chosen = Engine.selectPile(session, 1);
  assert.equal(chosen.length, 3);
  assert.equal(Engine.selectPile(session, 0), null, 'Cannot switch pile once chosen');

  const cl = Engine.drawClarifierCard(session, null);
  assert.ok(cl);
  assert.equal(cl.targetSlot, null);
  assert.ok(!allNine.has(cl.card.id));
});

test('synthesizeThreeCards produces complete Elemental Dignities and synthesis across spreads', () => {
  const spread = getSpreadById('timeline');
  const drawn = [
    { card: DECK[0], isReversed: false }, // Fool (Major, Air)
    { card: DECK[22], isReversed: true }, // Ace of Wands (Minor, Fire)
    { card: DECK[36], isReversed: false } // Ace of Cups (Minor, Water)
  ];
  const clarifier = { card: DECK[64], isReversed: false, targetSlot: 1 }; // Ace of Pentacles (Earth)
  const shadowCard = { card: DECK[18], isReversed: true }; // The Moon

  const syn = Engine.synthesizeThreeCards(drawn, spread, clarifier, shadowCard);
  assert.equal(syn.majorCount, 1);
  assert.equal(syn.reversedCount, 1);
  assert.equal(syn.dignity12.type, 'friendly-active'); // Air + Fire
  assert.equal(syn.dignity23.type, 'tension'); // Fire + Water
  assert.ok(syn.triadFlow.includes(DECK[0].nameVi));
  assert.ok(syn.clarifierNote.includes(DECK[64].nameVi));
  assert.ok(syn.shadowNote.includes(DECK[18].nameVi));
  assert.ok(syn.closingWhisper.length > 20);

  const plain = Engine.formatPlainTextSummary({
    spreadName: spread.name,
    positions: spread.positions,
    dateLabel: '01/12/2026',
    moonName: 'Trăng Tròn',
    drawn,
    clarifier,
    shadowCard,
    synthesis: syn
  });
  assert.ok(plain.includes(DECK[0].nameVi));
  assert.ok(plain.includes(DECK[18].nameVi));
});

test('getMoonPhase matches astronomical New Moon and Full Moon reference points', () => {
  // Known New Moon: 2024-04-08T18:21:00Z (Solar eclipse)
  const newMoon = Cosmic.getMoonPhase(new Date(Date.UTC(2024, 3, 8, 18, 21, 0)));
  assert.ok(newMoon.illumination <= 3, `Expected near 0% illumination, got ${newMoon.illumination}%`);
  assert.equal(newMoon.name, 'Trăng Non');

  // Known Full Moon: ~14.765 days later -> 2024-04-23T23:49:00Z
  const fullMoon = Cosmic.getMoonPhase(new Date(Date.UTC(2024, 3, 23, 23, 49, 0)));
  assert.ok(fullMoon.illumination >= 97, `Expected near 100% illumination, got ${fullMoon.illumination}%`);
  assert.equal(fullMoon.name, 'Trăng Tròn');
});

test('calculateBirthCards handles classic reductions and leap years accurately', () => {
  // 15/08/1996 -> 15 + 8 + 19 + 96 = 138 -> 1+3+8 = 12 -> pair [12 Hanged Man, 3 Empress]
  const res = Cosmic.calculateBirthCards(15, 8, 1996, DECK, 2026);
  assert.ok(res);
  assert.deepEqual(res.birthCards.map((c) => c.number), [12, 3]);
  assert.ok(res.personalYearCard);

  // 29/02/2000 -> leap year valid
  assert.ok(Cosmic.calculateBirthCards(29, 2, 2000, DECK, 2026));
  // 29/02/2001 -> non-leap year invalid
  assert.equal(Cosmic.calculateBirthCards(29, 2, 2001, DECK, 2026), null);
});
