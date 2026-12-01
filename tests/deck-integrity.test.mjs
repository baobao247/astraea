import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const ROOT = path.resolve(import.meta.dirname, '..');
const registry = require(path.join(ROOT, 'js', 'data', 'deck-registry.js'));

test('Deck has exactly 78 unique authentic Rider-Waite-Smith cards', () => {
  const { DECK } = registry;
  assert.equal(DECK.length, 78);

  const ids = new Set(DECK.map((c) => c.id));
  assert.equal(ids.size, 78, 'All card IDs must be unique');

  const counts = { major: 0, wands: 0, cups: 0, swords: 0, pentacles: 0 };
  for (const card of DECK) {
    counts[card.suit] = (counts[card.suit] || 0) + 1;
  }
  assert.deepEqual(counts, {
    major: 22,
    wands: 14,
    cups: 14,
    swords: 14,
    pentacles: 14
  });
});

test('Every card has complete non-empty Vietnamese copy and valid JPEG artwork on disk', () => {
  const { DECK } = registry;
  const summaries = new Set();

  for (const card of DECK) {
    assert.ok(card.nameVi && card.nameVi.length > 2, `Missing nameVi on ${card.id}`);
    assert.ok(card.nameEn && card.nameEn.length > 2, `Missing nameEn on ${card.id}`);
    assert.ok(card.archetype && card.archetype.length > 5, `Missing archetype on ${card.id}`);
    assert.ok(card.symbolism && card.symbolism.length > 10, `Missing symbolism on ${card.id}`);
    assert.ok(['fire', 'water', 'air', 'earth'].includes(card.element), `Invalid element on ${card.id}`);
    assert.ok(['blocked', 'internalized', 'imbalance', 'shadow'].includes(card.revLens), `Invalid revLens on ${card.id}`);
    assert.ok(card.contexts && card.contexts.love.length > 15, `Missing love context on ${card.id}`);
    assert.ok(card.contexts && card.contexts.work.length > 15, `Missing work context on ${card.id}`);
    assert.ok(card.contexts && card.contexts.inner.length > 15, `Missing inner context on ${card.id}`);

    for (const side of ['upright', 'reversed']) {
      const m = card[side];
      assert.ok(Array.isArray(m.keywords) && m.keywords.length >= 3, `${card.id}.${side} keywords`);
      assert.ok(m.summary && m.summary.length > 15, `${card.id}.${side} summary`);
      assert.ok(m.message && m.message.length > 25, `${card.id}.${side} message`);
      assert.ok(m.reflection && m.reflection.length > 10, `${card.id}.${side} reflection`);
      summaries.add(m.summary);
    }

    const imgPath = path.join(ROOT, card.image);
    assert.ok(fs.existsSync(imgPath), `Missing image file ${card.image}`);
    const buf = fs.readFileSync(imgPath);
    assert.ok(buf.length >= 12000, `Image too small: ${card.image}`);
    assert.equal(buf[0], 0xff);
    assert.equal(buf[1], 0xd8);
    assert.equal(buf[2], 0xff);
  }

  assert.equal(summaries.size, 156, 'Every card upright/reversed summary must be distinct');
});
