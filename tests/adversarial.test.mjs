import test from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const ROOT = path.resolve(import.meta.dirname, '..');
const { DECK } = require(path.join(ROOT, 'js', 'data', 'deck-registry.js'));
const Engine = require(path.join(ROOT, 'js', 'tarot-engine.js'));
const Cosmic = require(path.join(ROOT, 'js', 'cosmic-utils.js'));
const Storage = require(path.join(ROOT, 'js', 'storage-journal.js'));

test('Adversarial: Rejects duplicate fan picks and clarifier before 3 cards are drawn', () => {
  const session = Engine.createFanSession(DECK, 'timeline', false);
  assert.equal(Engine.drawClarifierCard(session, null), null, 'Cannot draw clarifier with 0 cards');

  const first = Engine.pickFanCard(session, 12);
  assert.ok(first);
  assert.equal(Engine.pickFanCard(session, 12), null, 'Cannot pick the same fan card twice');
  assert.equal(Engine.pickFanCard(session, -1), null, 'Negative fan index must return null');
  assert.equal(Engine.pickFanCard(session, 999), null, 'Out-of-bounds fan index must return null');
  assert.equal(Engine.drawClarifierCard(session, null), null, 'Cannot draw clarifier with only 1 card');
  assert.equal(Engine.revealShadowCard(session), null, 'Cannot reveal shadow card with only 1 card');
});

test('Adversarial: Rejects invalid calendar dates and extreme birth years', () => {
  assert.equal(Cosmic.calculateBirthCards(31, 2, 2024, DECK), null);
  assert.equal(Cosmic.calculateBirthCards(0, 5, 1999, DECK), null);
  assert.equal(Cosmic.calculateBirthCards(10, 13, 1999, DECK), null);
  assert.equal(Cosmic.calculateBirthCards(10, 5, 1700, DECK), null);
  assert.equal(Cosmic.calculateBirthCards(NaN, 5, 2000, DECK), null);
});

test('Adversarial: Storage import rejects malformed JSON, invalid card IDs, and strips __proto__', () => {
  assert.equal(Storage.parseAndValidateImport('not json {', DECK).ok, false);
  assert.equal(Storage.parseAndValidateImport('{"entries":"bad"}', DECK).ok, false);

  const maliciousPayload = JSON.stringify({
    __proto__: { polluted: true },
    entries: [
      {
        id: 'evil-1',
        spreadId: 'timeline',
        spreadName: 'Test',
        intention: '<img src=x onerror=alert(1)>',
        note: '<script>alert(1)</script>',
        cards: [
          { id: 'maj-00', isReversed: false },
          { id: 'non-existent-card', isReversed: false },
          { id: 'maj-02', isReversed: true }
        ]
      },
      {
        id: 'valid-1',
        spreadId: 'timeline',
        spreadName: 'Timeline',
        intention: '<img src=x onerror=alert(1)>',
        note: 'Safe plain text note',
        cards: [
          { id: 'maj-00', isReversed: false },
          { id: 'maj-01', isReversed: false },
          { id: 'maj-02', isReversed: true }
        ]
      }
    ]
  });

  const res = Storage.parseAndValidateImport(maliciousPayload, DECK);
  assert.equal(res.ok, true);
  assert.equal(res.entries.length, 1, 'Entry with bogus card ID must be dropped');
  assert.equal(res.entries[0].id, 'valid-1');
  assert.equal(({}).polluted, undefined, 'Object prototype must remain unpolluted');
});
