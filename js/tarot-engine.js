(function (root) {
  'use strict';
  var app = (root.TarotApp = root.TarotApp || {});

  var ELEMENT_NAMES = {
    fire: 'Lửa',
    water: 'Nước',
    air: 'Khí',
    earth: 'Đất'
  };

  var SUIT_DOMINANCE_NOTES = {
    fire: 'Hơi ấm của Bộ Gậy (Lửa) chiếm ưu thế — nguồn động lực, thôi thúc hành động và sự sáng tạo đang lên cao; chỉ cần giữ nhịp đều để không vội vàng đốt cháy giai đoạn.',
    water: 'Dòng chảy của Bộ Cốc (Nước) nổi bật — chuyện tình cảm, độ nhạy cảm và kết nối nội tâm đang dẫn dắt câu chuyện lúc này.',
    air: 'Khí chất của Bộ Kiếm (Khí) đậm nét — đầu óc đang phân tích rất nhiều, cần sự minh bạch hoặc buông bớt suy diễn tự làm mệt.',
    earth: 'Nền tảng của Bộ Tiền (Đất) chiếm ưu thế — trọng tâm đang đặt vào công việc thực tế, sức khỏe, tài chính và sự bền vững từng bước.'
  };

  function secureRandomFloat() {
    var cryptoObj = root.crypto;
    if (cryptoObj && typeof cryptoObj.getRandomValues === 'function') {
      var arr = new Uint32Array(1);
      cryptoObj.getRandomValues(arr);
      return arr[0] / 4294967296;
    }
    return Math.random();
  }

  function secureRandomInt(maxExclusive, rng) {
    if (maxExclusive <= 1) return 0;
    if (typeof rng === 'function') {
      return Math.floor(rng() * maxExclusive);
    }
    var cryptoObj = root.crypto;
    if (cryptoObj && typeof cryptoObj.getRandomValues === 'function') {
      var limit = Math.floor(0x100000000 / maxExclusive) * maxExclusive;
      var buf = new Uint32Array(1);
      var value;
      do {
        cryptoObj.getRandomValues(buf);
        value = buf[0];
      } while (value >= limit);
      return value % maxExclusive;
    }
    return Math.floor(Math.random() * maxExclusive);
  }

  function cryptoShuffle(deck, rng) {
    var copy = deck.slice();
    for (var i = copy.length - 1; i > 0; i--) {
      var j = secureRandomInt(i + 1, rng);
      var tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  /**
   * Physical Tarot deck cut: splits deck into two packets and swaps order.
   */
  function cutDeck(deck, cutFraction, rng) {
    if (!Array.isArray(deck) || deck.length < 4) return deck ? deck.slice() : [];
    var frac = typeof cutFraction === 'number' && !Number.isNaN(cutFraction)
      ? Math.max(0.15, Math.min(0.85, cutFraction))
      : (0.28 + (typeof rng === 'function' ? rng() : secureRandomFloat()) * 0.44);
    var splitIdx = Math.max(1, Math.min(deck.length - 1, Math.floor(deck.length * frac)));
    return deck.slice(splitIdx).concat(deck.slice(0, splitIdx));
  }

  function shouldReverse(allowReversed, rate, rng) {
    if (!allowReversed) return false;
    var r = typeof rng === 'function' ? rng() : secureRandomFloat();
    return r < (typeof rate === 'number' ? rate : 0.25);
  }

  function makeDrawnItem(card, isReversed, slotIndex, isClarifier, targetSlot) {
    return {
      card: card,
      isReversed: Boolean(isReversed),
      revealed: false,
      slotIndex: slotIndex,
      isClarifier: Boolean(isClarifier),
      targetSlot: typeof targetSlot === 'number' ? targetSlot : null
    };
  }

  function createFanSession(deck, spreadId, allowReversed, rng, preserveOrder) {
    var shuffled = preserveOrder ? deck.slice() : cryptoShuffle(deck, rng);
    var fanSlots = shuffled.map(function (card, idx) {
      return {
        fanIndex: idx,
        card: card,
        isReversed: shouldReverse(allowReversed, 0.25, rng),
        picked: false
      };
    });
    return {
      mode: 'fan',
      spreadId: spreadId,
      allowReversed: Boolean(allowReversed),
      fanSlots: fanSlots,
      drawn: [],
      clarifier: null,
      shadowCard: null,
      remainingDeck: []
    };
  }

  function pickFanCard(session, fanIndex) {
    if (!session || session.mode !== 'fan') return null;
    if (session.drawn.length >= 3) return null;
    var slot = session.fanSlots[fanIndex];
    if (!slot || slot.picked) return null;

    for (var i = 0; i < session.drawn.length; i++) {
      if (session.drawn[i].card.id === slot.card.id) return null;
    }

    slot.picked = true;
    var item = makeDrawnItem(slot.card, slot.isReversed, session.drawn.length, false, null);
    session.drawn.push(item);

    if (session.drawn.length === 3) {
      session.remainingDeck = session.fanSlots
        .filter(function (s) { return !s.picked; })
        .map(function (s) { return s.card; });
    }
    return item;
  }

  function createPileSession(deck, spreadId, allowReversed, rng, preserveOrder) {
    var shuffled = preserveOrder ? deck.slice() : cryptoShuffle(deck, rng);
    var piles = [[], [], []];
    for (var p = 0; p < 3; p++) {
      for (var c = 0; c < 3; c++) {
        var card = shuffled[p * 3 + c];
        piles[p].push(makeDrawnItem(card, shouldReverse(allowReversed, 0.25, rng), c, false, null));
      }
    }
    return {
      mode: 'piles',
      spreadId: spreadId,
      allowReversed: Boolean(allowReversed),
      piles: piles,
      selectedPileIndex: null,
      drawn: [],
      clarifier: null,
      shadowCard: null,
      remainingDeck: shuffled.slice(9)
    };
  }

  function selectPile(session, pileIndex) {
    if (!session || session.mode !== 'piles') return null;
    if (session.selectedPileIndex !== null) return null;
    if (pileIndex < 0 || pileIndex >= session.piles.length) return null;

    session.selectedPileIndex = pileIndex;
    session.drawn = session.piles[pileIndex].map(function (item) {
      return makeDrawnItem(item.card, item.isReversed, item.slotIndex, false, null);
    });
    return session.drawn;
  }

  function collectUsedIds(session) {
    var used = {};
    for (var i = 0; i < session.drawn.length; i++) {
      used[session.drawn[i].card.id] = true;
    }
    if (session.clarifier && session.clarifier.card) {
      used[session.clarifier.card.id] = true;
    }
    if (session.shadowCard && session.shadowCard.card) {
      used[session.shadowCard.card.id] = true;
    }
    return used;
  }

  function drawClarifierCard(session, targetSlot, rng) {
    if (!session || session.drawn.length !== 3) return null;
    if (session.clarifier) return null;

    var usedIds = collectUsedIds(session);
    var pool = (session.remainingDeck || []).filter(function (card) {
      return !usedIds[card.id];
    });
    if (pool.length === 0) return null;

    var idx = secureRandomInt(pool.length, rng);
    var chosen = pool[idx];
    var normalizedTarget = (targetSlot === 0 || targetSlot === 1 || targetSlot === 2) ? targetSlot : null;
    var clarifier = makeDrawnItem(
      chosen,
      shouldReverse(session.allowReversed, 0.25, rng),
      3,
      true,
      normalizedTarget
    );
    session.clarifier = clarifier;
    session.remainingDeck = pool.filter(function (_, k) { return k !== idx; });
    return clarifier;
  }

  /**
   * Bottom-of-the-deck Shadow Card: unspoken subconscious anchor beneath the 3-card spread.
   */
  function revealShadowCard(session, rng) {
    if (!session || session.drawn.length !== 3) return null;
    if (session.shadowCard) return null;

    var usedIds = collectUsedIds(session);
    var pool = (session.remainingDeck || []).filter(function (card) {
      return !usedIds[card.id];
    });
    if (pool.length === 0) return null;

    var bottomCard = pool[pool.length - 1];
    var shadow = {
      card: bottomCard,
      isReversed: shouldReverse(session.allowReversed, 0.25, rng),
      revealed: true,
      isShadow: true
    };
    session.shadowCard = shadow;
    session.remainingDeck = pool.slice(0, pool.length - 1);
    return shadow;
  }

  function getElementalDignity(el1, el2) {
    if (el1 === el2) {
      return {
        type: 'resonance',
        label: 'Đồng Nguyên Tố',
        description: ELEMENT_NAMES[el1] + ' gặp ' + ELEMENT_NAMES[el2] + ' khuếch đại cùng một tần số năng lượng.'
      };
    }
    var pair = [el1, el2].sort().join('-');
    if (pair === 'air-fire') {
      return {
        type: 'friendly-active',
        label: 'Tương Sinh Chủ Động',
        description: 'Gió thổi bùng Lửa — suy nghĩ và cảm hứng thúc đẩy nhau chuyển động nhanh.'
      };
    }
    if (pair === 'earth-water') {
      return {
        type: 'friendly-passive',
        label: 'Tương Sinh Tĩnh Tại',
        description: 'Nước tưới mát Đất — cảm xúc và thực tế nâng đỡ nhau thành hình bền vững.'
      };
    }
    if (pair === 'fire-water') {
      return {
        type: 'tension',
        label: 'Đối Sức Chuyển Hóa',
        description: 'Lửa và Nước đứng cạnh tạo hơi ấm hoặc va chạm giữa thôi thúc hành động và nỗi nhạy cảm.'
      };
    }
    if (pair === 'air-earth') {
      return {
        type: 'tension',
        label: 'Khác Nhịp Lý Trí – Thực Tế',
        description: 'Khí và Đất nhắc bạn dung hòa giữa ý tưởng bay cao với bước chân vững trên mặt đất.'
      };
    }
    return {
      type: 'bridge',
      label: 'Chuyển Nhịp Trung Tính',
      description: ELEMENT_NAMES[el1] + ' và ' + ELEMENT_NAMES[el2] + ' bổ sung một góc nhìn mới cho mạch trải bài.'
    };
  }

  function describeArcanaAndActs(drawnCards, majorCount) {
    var base;
    if (majorCount === 3) {
      base = 'Cả ba lá đều thuộc Ẩn Chính — đây không chỉ là chuyện vụn vặt thường ngày, mà là một khúc chuyển lớn chạm tới bài học trưởng thành sâu bên trong bạn.';
    } else if (majorCount === 2) {
      base = 'Hai lá Ẩn Chính cùng xuất hiện cho thấy bối cảnh này mang trọng lượng tinh thần rõ rệt, mời bạn lắng nghe trực giác nhiều hơn một chút.';
    } else if (majorCount === 1) {
      base = 'Một lá Ẩn Chính đứng làm trục neo giữa các lá Ẩn Phụ — có một chủ đề cốt lõi đang đi qua đời sống thường nhật của bạn.';
    } else {
      base = 'Cả ba lá đều thuộc Ẩn Phụ — mọi chuyển biến lúc này nằm khá gần tầm tay, phản ánh nhịp cảm xúc, suy nghĩ và thói quen hằng ngày mà bạn hoàn toàn có thể tự điều chỉnh.';
    }

    var acts = [];
    for (var i = 0; i < 3; i++) {
      var c = drawnCards[i].card;
      if (c.arcana !== 'major') continue;
      if (c.number <= 7 && acts.indexOf('Hồi I (Định hình bản thân)') === -1) acts.push('Hồi I (Định hình bản thân)');
      else if (c.number >= 8 && c.number <= 14 && acts.indexOf('Hồi II (Soi sáng nội tâm)') === -1) acts.push('Hồi II (Soi sáng nội tâm)');
      else if (c.number >= 15 && acts.indexOf('Hồi III (Chuyển hóa & Trọn vẹn)') === -1) acts.push('Hồi III (Chuyển hóa & Trọn vẹn)');
    }
    if (acts.length > 0) {
      base += ' Hành trình Kẻ Khờ đi qua ' + acts.join(' → ') + '.';
    }
    return base;
  }

  function describeOrientationFlow(reversedCount) {
    if (reversedCount === 0) {
      return 'Ba lá đều mở xuôi cho thấy dòng năng lượng đang lưu thông tự nhiên ra bên ngoài, dễ nhận diện và dễ bước tiếp.';
    }
    if (reversedCount === 1) {
      return 'Có một lá quay ngược như điểm chững nhẹ — một phần năng lượng đang quay vào trong để bạn soi kỹ hơn trước khi bật ra ngoài.';
    }
    if (reversedCount === 2) {
      return 'Hai lá quay ngược gợi ý nhịp điệu hiện tại thiên về lắng lại, tháo gỡ những vướng bận thầm kín hơn là thúc ép kết quả bên ngoài.';
    }
    return 'Cả ba lá đều quay ngược không phải điềm xấu, mà là lời nhắc dịu dàng rằng phần lớn câu chuyện lúc này đang diễn ra trong thế giới nội tâm cần được chăm sóc trước.';
  }

  function buildNumerologyAndCourtNote(drawnCards) {
    var nums = {};
    var courts = [];
    var aces = 0;
    for (var i = 0; i < 3; i++) {
      var card = drawnCards[i].card;
      if (card.arcana === 'minor') {
        if (card.number === 1) aces++;
        if (card.number >= 11) courts.push(card.nameVi);
        else nums[card.number] = (nums[card.number] || 0) + 1;
      }
    }
    var parts = [];
    var repeated = Object.keys(nums).filter(function (k) { return nums[k] >= 2; });
    if (repeated.length > 0) {
      parts.push('Sự lặp lại của số ' + repeated.join(', ') + ' nhấn mạnh một nhịp bài học đang gõ cửa nhiều lần để bạn chú ý hơn.');
    }
    if (aces >= 2) {
      parts.push('Nhiều lá Át xuất hiện báo hiệu nhiều hạt giống khởi đầu mới cùng lúc — hãy chọn mầm ưu tiên nhất để ươm trước.');
    }
    if (courts.length >= 1) {
      parts.push('Sự hiện diện của Lá Hoàng Gia (' + courts.join(', ') + ') có thể đại diện cho một người thật quanh bạn, hoặc chính khí chất bạn đang cần thể hiện.');
    }
    return parts.join(' ');
  }

  function synthesizeThreeCards(drawnCards, spread, clarifier, shadowCard) {
    if (!drawnCards || drawnCards.length < 3) return null;

    var counts = { fire: 0, water: 0, air: 0, earth: 0 };
    var majorCount = 0;
    var reversedCount = 0;

    for (var i = 0; i < 3; i++) {
      var item = drawnCards[i];
      counts[item.card.element] = (counts[item.card.element] || 0) + 1;
      if (item.card.arcana === 'major') majorCount++;
      if (item.isReversed) reversedCount++;
    }

    var sortedElements = Object.keys(counts).sort(function (a, b) {
      return counts[b] - counts[a];
    });
    var dominantEl = sortedElements[0];
    var missingEls = sortedElements.filter(function (k) { return counts[k] === 0; });

    var d12 = getElementalDignity(drawnCards[0].card.element, drawnCards[1].card.element);
    var d23 = getElementalDignity(drawnCards[1].card.element, drawnCards[2].card.element);

    var c0 = drawnCards[0];
    var c1 = drawnCards[1];
    var c2 = drawnCards[2];
    var m0 = c0.isReversed ? c0.card.reversed : c0.card.upright;
    var m1 = c1.isReversed ? c1.card.reversed : c1.card.upright;
    var m2 = c2.isReversed ? c2.card.reversed : c2.card.upright;

    var triadFlow = [
      'Khởi đi từ ' + spread.positions[0].label + ' với lá ' + c0.card.nameVi + (c0.isReversed ? ' (Ngược)' : '') +
        ', dòng chảy mang sắc thái ' + m0.keywords.slice(0, 2).join(', ').toLowerCase() + '.',
      'Bước sang ' + spread.positions[1].label + ', lá ' + c1.card.nameVi + (c1.isReversed ? ' (Ngược)' : '') +
        ' đặt trọng tâm vào ' + m1.keywords.slice(0, 2).join(' và ').toLowerCase() + ' (' + d12.label + ').',
      'Và hướng về ' + spread.positions[2].label + ', lá ' + c2.card.nameVi + (c2.isReversed ? ' (Ngược)' : '') +
        ' mở ra dư âm ' + m2.keywords.slice(0, 2).join(', ').toLowerCase() + ' (' + d23.label + ').'
    ].join(' ');

    var dominanceText = counts[dominantEl] >= 2
      ? SUIT_DOMINANCE_NOTES[dominantEl]
      : ('Các nguyên tố phân bổ cân bằng quanh ' + ELEMENT_NAMES[dominantEl] + '.');
    var missingNote = missingEls.length > 0 && missingEls.length <= 2
      ? ' Khoảng vắng của ' + missingEls.map(function (e) { return ELEMENT_NAMES[e]; }).join(' và ') +
        ' gợi ý bạn có thể mượn thêm chất liệu này để giữ thế cân bằng.'
      : '';

    var closingWhisper = 'Giữ nhịp nhẹ giữa ' + c0.card.nameVi + ' và ' + c2.card.nameVi +
      ' — câu trả lời rõ ràng nhất thường nảy nở từ sự lắng nghe chân thật ở ' + c1.card.nameVi + '.';

    var clarifierNote = '';
    if (clarifier && clarifier.card) {
      var clMeaning = clarifier.isReversed ? clarifier.card.reversed : clarifier.card.upright;
      if (typeof clarifier.targetSlot === 'number' && drawnCards[clarifier.targetSlot]) {
        var target = drawnCards[clarifier.targetSlot];
        var dTarget = getElementalDignity(target.card.element, clarifier.card.element);
        clarifierNote = 'Lá bổ sung ' + clarifier.card.nameVi + (clarifier.isReversed ? ' (Ngược)' : '') +
          ' soi gần hơn vào "' + spread.positions[clarifier.targetSlot].label + '" (' + target.card.nameVi +
          '): ' + clMeaning.summary + ' (' + dTarget.label + ').';
      } else {
        clarifierNote = 'Lá thông điệp bổ sung ' + clarifier.card.nameVi + (clarifier.isReversed ? ' (Ngược)' : '') +
          ' khép lại trải bài bằng lời nhắc: ' + clMeaning.summary;
      }
    }

    var shadowNote = '';
    if (shadowCard && shadowCard.card) {
      var shMeaning = shadowCard.isReversed ? shadowCard.card.reversed : shadowCard.card.upright;
      shadowNote = 'Lá Đáy Bộ Bài — ' + shadowCard.card.nameVi + (shadowCard.isReversed ? ' (Ngược)' : '') +
        ' — cho thấy dòng chảy nền âm thầm bên dưới trải bài: ' + shMeaning.summary;
    }

    return {
      majorCount: majorCount,
      reversedCount: reversedCount,
      elementCounts: counts,
      dominantElement: dominantEl,
      missingElements: missingEls,
      dignity12: d12,
      dignity23: d23,
      arcanaInsight: describeArcanaAndActs(drawnCards, majorCount),
      elementalInsight: dominanceText + ' ' + d12.description + ' ' + d23.description + missingNote,
      orientationInsight: describeOrientationFlow(reversedCount),
      numerologyEcho: buildNumerologyAndCourtNote(drawnCards),
      triadFlow: triadFlow,
      closingWhisper: closingWhisper,
      clarifierNote: clarifierNote,
      shadowNote: shadowNote
    };
  }

  function formatPlainTextSummary(payload) {
    if (!payload || !payload.drawn || payload.drawn.length < 3) return '';
    var lines = [
      'ASTRAEA · TAROT — ' + (payload.spreadName || 'Trải Bài 3 Lá'),
      'Ngày: ' + (payload.dateLabel || '') + (payload.moonName ? ' · ' + payload.moonName : '')
    ];
    if (payload.intention) {
      lines.push('Ý niệm: "' + payload.intention + '"');
    }
    lines.push('');
    payload.drawn.forEach(function (item, idx) {
      var pos = payload.positions && payload.positions[idx] ? payload.positions[idx].label : ('Lá ' + (idx + 1));
      var m = item.isReversed ? item.card.reversed : item.card.upright;
      lines.push((idx + 1) + '. [' + pos + '] ' + item.card.nameVi + (item.isReversed ? ' (Ngược)' : ' (Xuôi)') + ' — ' + m.summary);
    });
    if (payload.clarifier && payload.clarifier.card) {
      var cm = payload.clarifier.isReversed ? payload.clarifier.card.reversed : payload.clarifier.card.upright;
      lines.push('+1 Lá bổ sung: ' + payload.clarifier.card.nameVi + (payload.clarifier.isReversed ? ' (Ngược)' : ' (Xuôi)') + ' — ' + cm.summary);
    }
    if (payload.shadowCard && payload.shadowCard.card) {
      var sm = payload.shadowCard.isReversed ? payload.shadowCard.card.reversed : payload.shadowCard.card.upright;
      lines.push('Lá đáy bộ bài (Năng lượng nền): ' + payload.shadowCard.card.nameVi + (payload.shadowCard.isReversed ? ' (Ngược)' : ' (Xuôi)') + ' — ' + sm.summary);
    }
    if (payload.synthesis) {
      lines.push('');
      lines.push('Mạch chung: ' + payload.synthesis.triadFlow);
      lines.push('Lời nhắn đọng lại: “' + payload.synthesis.closingWhisper + '”');
    }
    return lines.join('\n');
  }

  var engine = {
    ELEMENT_NAMES: ELEMENT_NAMES,
    cryptoShuffle: cryptoShuffle,
    cutDeck: cutDeck,
    shouldReverse: shouldReverse,
    createFanSession: createFanSession,
    pickFanCard: pickFanCard,
    createPileSession: createPileSession,
    selectPile: selectPile,
    drawClarifierCard: drawClarifierCard,
    revealShadowCard: revealShadowCard,
    getElementalDignity: getElementalDignity,
    synthesizeThreeCards: synthesizeThreeCards,
    formatPlainTextSummary: formatPlainTextSummary
  };

  app.Engine = engine;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = engine;
  }
})(typeof window !== 'undefined' ? window : globalThis);
