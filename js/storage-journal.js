(function (root) {
  'use strict';
  var app = (root.TarotApp = root.TarotApp || {});

  var KEYS = {
    journal: 'astraea_tarot_v1_journal',
    daily: 'astraea_tarot_v1_daily',
    prefs: 'astraea_tarot_v1_prefs'
  };

  var MAX_ENTRIES = 120;
  var MAX_TEXT_LEN = 800;

  function getMemoryStore() {
    if (!root.__astraeaMemStore) {
      root.__astraeaMemStore = {};
    }
    return root.__astraeaMemStore;
  }

  function safeGet(key) {
    try {
      if (root.localStorage) {
        return root.localStorage.getItem(key);
      }
    } catch (_) {}
    return getMemoryStore()[key] || null;
  }

  function safeSet(key, val) {
    try {
      if (root.localStorage) {
        root.localStorage.setItem(key, val);
        return true;
      }
    } catch (_) {}
    getMemoryStore()[key] = val;
    return false;
  }

  function cleanText(value, maxLen) {
    if (typeof value !== 'string') return '';
    return value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim().slice(0, maxLen || MAX_TEXT_LEN);
  }

  function isPlainSafeKey(k) {
    return k !== '__proto__' && k !== 'constructor' && k !== 'prototype';
  }

  function sanitizeCardRef(raw, validDeckMap) {
    if (!raw || typeof raw !== 'object') return null;
    var id = cleanText(raw.id, 32);
    if (!id || (validDeckMap && !validDeckMap[id])) return null;
    return {
      id: id,
      isReversed: Boolean(raw.isReversed),
      targetSlot: typeof raw.targetSlot === 'number' && raw.targetSlot >= 0 && raw.targetSlot <= 2
        ? raw.targetSlot
        : null
    };
  }

  function validateEntry(raw, validDeckMap) {
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null;
    var id = cleanText(raw.id, 64);
    var spreadId = cleanText(raw.spreadId, 32);
    var mode = raw.mode === 'piles' ? 'piles' : 'fan';
    if (!id || !spreadId || !Array.isArray(raw.cards) || raw.cards.length !== 3) return null;

    var cards = [];
    for (var i = 0; i < 3; i++) {
      var c = sanitizeCardRef(raw.cards[i], validDeckMap);
      if (!c) return null;
      cards.push(c);
    }

    var clarifier = raw.clarifier ? sanitizeCardRef(raw.clarifier, validDeckMap) : null;
    var shadowCard = raw.shadowCard ? sanitizeCardRef(raw.shadowCard, validDeckMap) : null;
    var createdAt = typeof raw.createdAt === 'string' && !Number.isNaN(Date.parse(raw.createdAt))
      ? raw.createdAt
      : new Date().toISOString();

    return {
      id: id,
      createdAt: createdAt,
      mode: mode,
      spreadId: spreadId,
      spreadName: cleanText(raw.spreadName, 120),
      moonPhase: cleanText(raw.moonPhase, 80),
      intention: cleanText(raw.intention, 240),
      note: cleanText(raw.note, MAX_TEXT_LEN),
      mood: cleanText(raw.mood, 40),
      cards: cards,
      clarifier: clarifier,
      shadowCard: shadowCard
    };
  }

  function buildDeckMap(deck) {
    if (!Array.isArray(deck)) return null;
    var map = Object.create(null);
    for (var i = 0; i < deck.length; i++) {
      map[deck[i].id] = deck[i];
    }
    return map;
  }

  function loadJournal(deck) {
    var raw = safeGet(KEYS.journal);
    if (!raw) return [];
    try {
      var parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return [];
      var deckMap = buildDeckMap(deck);
      var out = [];
      for (var i = 0; i < parsed.length && out.length < MAX_ENTRIES; i++) {
        var entry = validateEntry(parsed[i], deckMap);
        if (entry) out.push(entry);
      }
      return out;
    } catch (_) {
      return [];
    }
  }

  function persistJournal(entries) {
    safeSet(KEYS.journal, JSON.stringify(entries.slice(0, MAX_ENTRIES)));
  }

  function saveReading(entryInput, deck) {
    var deckMap = buildDeckMap(deck);
    var entry = validateEntry({
      id: entryInput.id || ('r-' + Date.now() + '-' + Math.floor(Math.random() * 10000)),
      createdAt: entryInput.createdAt || new Date().toISOString(),
      mode: entryInput.mode,
      spreadId: entryInput.spreadId,
      spreadName: entryInput.spreadName,
      moonPhase: entryInput.moonPhase,
      intention: entryInput.intention,
      note: entryInput.note,
      mood: entryInput.mood,
      cards: entryInput.cards,
      clarifier: entryInput.clarifier || null,
      shadowCard: entryInput.shadowCard || null
    }, deckMap);

    if (!entry) return null;
    var list = loadJournal(deck);
    list.unshift(entry);
    persistJournal(list);
    return entry;
  }

  function updateReadingNote(id, note, mood, deck) {
    var list = loadJournal(deck);
    var updated = null;
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === id) {
        list[i].note = cleanText(note, MAX_TEXT_LEN);
        if (typeof mood === 'string') list[i].mood = cleanText(mood, 40);
        updated = list[i];
        break;
      }
    }
    if (updated) persistJournal(list);
    return updated;
  }

  function deleteReading(id, deck) {
    var list = loadJournal(deck).filter(function (e) { return e.id !== id; });
    persistJournal(list);
    return list;
  }

  function computeJournalStats(entries, deck) {
    var deckMap = buildDeckMap(deck) || {};
    var elements = { fire: 0, water: 0, air: 0, earth: 0 };
    var majorCount = 0;
    var totalCards = 0;

    for (var i = 0; i < entries.length; i++) {
      var list = entries[i].cards.slice();
      if (entries[i].clarifier) list.push(entries[i].clarifier);
      if (entries[i].shadowCard) list.push(entries[i].shadowCard);
      for (var j = 0; j < list.length; j++) {
        var card = deckMap[list[j].id];
        if (!card) continue;
        totalCards++;
        elements[card.element] = (elements[card.element] || 0) + 1;
        if (card.arcana === 'major') majorCount++;
      }
    }

    return {
      totalReadings: entries.length,
      totalCards: totalCards,
      majorCount: majorCount,
      elements: elements
    };
  }

  function exportJournalPayload(entries) {
    return JSON.stringify({
      app: 'astraea-tarot',
      version: 1,
      exportedAt: new Date().toISOString(),
      entries: entries
    }, null, 2);
  }

  /**
   * Strict JSON import validator protecting against prototype pollution and malformed data.
   */
  function parseAndValidateImport(jsonText, deck) {
    if (typeof jsonText !== 'string' || jsonText.length > 500000) {
      return { ok: false, error: 'Tệp sao lưu quá lớn hoặc không hợp lệ.' };
    }
    var parsed;
    try {
      parsed = JSON.parse(jsonText, function (key, value) {
        if (!isPlainSafeKey(key)) return undefined;
        return value;
      });
    } catch (_) {
      return { ok: false, error: 'Không thể đọc định dạng JSON của tệp.' };
    }

    var rawList = Array.isArray(parsed)
      ? parsed
      : (parsed && typeof parsed === 'object' && Array.isArray(parsed.entries) ? parsed.entries : null);

    if (!rawList) {
      return { ok: false, error: 'Cấu trúc nhật ký không đúng định dạng Astraea.' };
    }

    var deckMap = buildDeckMap(deck);
    var valid = [];
    for (var i = 0; i < rawList.length && valid.length < MAX_ENTRIES; i++) {
      var item = validateEntry(rawList[i], deckMap);
      if (item) valid.push(item);
    }

    if (valid.length === 0 && rawList.length > 0) {
      return { ok: false, error: 'Không tìm thấy bản ghi trải bài hợp lệ nào trong tệp.' };
    }

    return { ok: true, entries: valid };
  }

  function loadDailyRecord() {
    var raw = safeGet(KEYS.daily);
    if (!raw) return null;
    try {
      var obj = JSON.parse(raw);
      if (obj && typeof obj.dateKey === 'string' && typeof obj.cardId === 'string') {
        return obj;
      }
    } catch (_) {}
    return null;
  }

  function saveDailyRecord(record) {
    safeSet(KEYS.daily, JSON.stringify({
      dateKey: cleanText(record.dateKey, 20),
      cardId: cleanText(record.cardId, 32),
      isReversed: Boolean(record.isReversed),
      flipped: Boolean(record.flipped)
    }));
  }

  function loadPrefs() {
    var defaults = { sound: false, motionPaused: false, allowReversed: true, readingSize: 'normal' };
    var raw = safeGet(KEYS.prefs);
    if (!raw) return defaults;
    try {
      var obj = JSON.parse(raw);
      return {
        sound: Boolean(obj.sound),
        motionPaused: Boolean(obj.motionPaused),
        allowReversed: obj.allowReversed === undefined ? true : Boolean(obj.allowReversed),
        readingSize: obj.readingSize === 'large' ? 'large' : 'normal'
      };
    } catch (_) {
      return defaults;
    }
  }

  function savePrefs(prefs) {
    safeSet(KEYS.prefs, JSON.stringify({
      sound: Boolean(prefs.sound),
      motionPaused: Boolean(prefs.motionPaused),
      allowReversed: Boolean(prefs.allowReversed),
      readingSize: prefs.readingSize === 'large' ? 'large' : 'normal'
    }));
  }

  var storage = {
    KEYS: KEYS,
    cleanText: cleanText,
    loadJournal: loadJournal,
    persistJournal: persistJournal,
    saveReading: saveReading,
    updateReadingNote: updateReadingNote,
    deleteReading: deleteReading,
    computeJournalStats: computeJournalStats,
    exportJournalPayload: exportJournalPayload,
    parseAndValidateImport: parseAndValidateImport,
    loadDailyRecord: loadDailyRecord,
    saveDailyRecord: saveDailyRecord,
    loadPrefs: loadPrefs,
    savePrefs: savePrefs
  };

  app.Storage = storage;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = storage;
  }
})(typeof window !== 'undefined' ? window : globalThis);
