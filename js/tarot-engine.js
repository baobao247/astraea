(function (root) {
  'use strict';
  var app = (root.TarotApp = root.TarotApp || {});

  var ELEMENT_NAMES = {
    fire: 'Lửa',
    water: 'Nước',
    air: 'Khí',
    earth: 'Đất'
  };

  /**
   * Cryptographically unbiased random float in [0, 1).
   */
  function secureRandomFloat() {
    var cryptoObj = root.crypto;
    if (cryptoObj && typeof cryptoObj.getRandomValues === 'function') {
      var arr = new Uint32Array(1);
      cryptoObj.getRandomValues(arr);
      return arr[0] / 4294967296;
    }
    return Math.random();
  }

  /**
   * Unbiased integer in [0, maxExclusive) using rejection sampling.
   */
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

  /**
   * Fisher-Yates shuffle returning a new array without mutating input.
   */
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

  /**
   * Mode 1: Shuffle all 78 cards into a fan for manual 3-card intuition picking.
   */
  function createFanSession(deck, spreadId, allowReversed, rng) {
    var shuffled = cryptoShuffle(deck, rng);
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
      remainingDeck: []
    };
  }

  /**
   * Pick 1 card from the 78-card fan (up to 3 unique cards).
   */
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

  /**
   * Mode 2: Shuffle and split into 3 completely disjoint 3-card piles + 69 remaining cards.
   */
  function createPileSession(deck, spreadId, allowReversed, rng) {
    var shuffled = cryptoShuffle(deck, rng);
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

  /**
   * Optional +1 Clarifier obeying the traditional One-Card Limit.
   */
  function drawClarifierCard(session, targetSlot, rng) {
    if (!session || session.drawn.length !== 3) return null;
    if (session.clarifier) return null;

    var usedIds = {};
    for (var i = 0; i < session.drawn.length; i++) {
      usedIds[session.drawn[i].card.id] = true;
    }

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
   * Golden Dawn Elemental Dignities between two adjacent cards.
   */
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

  function describeArcanaBalance(majorCount) {
    if (majorCount === 3) {
      return 'Cả ba lá đều thuộc Ẩn Chính — đây không chỉ là chuyện vụn vặt thường ngày, mà là một khúc chuyển lớn chạm tới bài học trưởng thành sâu bên trong bạn.';
    }
    if (majorCount === 2) {
      return 'Hai lá Ẩn Chính cùng xuất hiện cho thấy bối cảnh này mang trọng lượng tinh thần rõ rệt, mời bạn lắng nghe trực giác nhiều hơn một chút.';
    }
    if (majorCount === 1) {
      return 'Một lá Ẩn Chính đứng làm trục neo giữa hai lá Ẩn Phụ — có một chủ đề cốt lõi đang đi qua đời sống thường nhật của bạn.';
    }
    return 'Cả ba lá đều thuộc Ẩn Phụ — mọi chuyển biến lúc này nằm khá gần tầm tay, phản ánh nhịp cảm xúc, suy nghĩ và thói quen hằng ngày mà bạn hoàn toàn có thể tự điều chỉnh.';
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

  function detectNumerologyEcho(drawnCards) {
    var nums = {};
    var courts = 0;
    for (var i = 0; i < drawnCards.length; i++) {
      var card = drawnCards[i].card;
      if (card.arcana === 'minor' && card.number >= 11) courts++;
      var key = card.arcana === 'minor' ? String(card.number) : '';
      if (key) nums[key] = (nums[key] || 0) + 1;
    }
    var repeated = Object.keys(nums).filter(function (k) { return nums[k] >= 2; });
    if (repeated.length > 0) {
      return 'Sự lặp lại của con số ' + repeated.join(', ') + ' nhấn mạnh một nhịp bài học đang gõ cửa nhiều lần để bạn chú ý hơn.';
    }
    if (courts >= 2) {
      return 'Nhiều lá Hoàng Gia cùng xuất hiện phản ánh các vai trò, khí chất con người hoặc cách bạn đang đứng vững trong ứng xử.';
    }
    return '';
  }

  /**
   * Synthesize 3 main cards (+ optional clarifier) using authentic Tarot traditions.
   */
  function synthesizeThreeCards(drawnCards, spread, clarifier) {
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

    var pos0 = spread.positions[0].label;
    var pos1 = spread.positions[1].label;
    var pos2 = spread.positions[2].label;

    var c0 = drawnCards[0];
    var c1 = drawnCards[1];
    var c2 = drawnCards[2];

    var meaning0 = c0.isReversed ? c0.card.reversed : c0.card.upright;
    var meaning1 = c1.isReversed ? c1.card.reversed : c1.card.upright;
    var meaning2 = c2.isReversed ? c2.card.reversed : c2.card.upright;

    var triadFlow = [
      'Khởi đi từ ' + pos0 + ' với lá ' + c0.card.nameVi + (c0.isReversed ? ' (Ngược)' : '') +
        ', dòng chảy mang sắc thái ' + meaning0.keywords.slice(0, 2).join(', ').toLowerCase() + '.',
      'Bước sang ' + pos1 + ', lá ' + c1.card.nameVi + (c1.isReversed ? ' (Ngược)' : '') +
        ' đặt trọng tâm vào ' + meaning1.keywords.slice(0, 2).join(' và ').toLowerCase() +
        ' (' + d12.label + ').',
      'Và khi hướng về ' + pos2 + ', lá ' + c2.card.nameVi + (c2.isReversed ? ' (Ngược)' : '') +
        ' mở ra dư âm ' + meaning2.keywords.slice(0, 2).join(', ').toLowerCase() +
        ' (' + d23.label + ').'
    ].join(' ');

    var dominantNote = 'Nguyên tố nổi bật nhất trong trải bài là ' + ELEMENT_NAMES[dominantEl] +
      (counts[dominantEl] >= 2 ? ' (' + counts[dominantEl] + '/3 lá)' : '') +
      '.';
    var missingNote = missingEls.length > 0 && missingEls.length <= 2
      ? ' Khoảng vắng của nguyên tố ' + missingEls.map(function (e) { return ELEMENT_NAMES[e]; }).join(' và ') +
        ' gợi ý bạn có thể mượn thêm chút chất liệu này để cân bằng hơn.'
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
          ' soi gần hơn vào vị trí "' + spread.positions[clarifier.targetSlot].label + '" (' + target.card.nameVi +
          '): ' + clMeaning.summary + ' (' + dTarget.label + ').';
      } else {
        clarifierNote = 'Lá thông điệp bổ sung ' + clarifier.card.nameVi + (clarifier.isReversed ? ' (Ngược)' : '') +
          ' khép lại trải bài bằng lời nhắc: ' + clMeaning.summary;
      }
    }

    return {
      majorCount: majorCount,
      reversedCount: reversedCount,
      elementCounts: counts,
      dominantElement: dominantEl,
      missingElements: missingEls,
      dignity12: d12,
      dignity23: d23,
      arcanaInsight: describeArcanaBalance(majorCount),
      elementalInsight: dominantNote + ' ' + d12.description + ' ' + d23.description + missingNote,
      orientationInsight: describeOrientationFlow(reversedCount),
      numerologyEcho: detectNumerologyEcho(drawnCards),
      triadFlow: triadFlow,
      closingWhisper: closingWhisper,
      clarifierNote: clarifierNote
    };
  }

  var engine = {
    ELEMENT_NAMES: ELEMENT_NAMES,
    cryptoShuffle: cryptoShuffle,
    shouldReverse: shouldReverse,
    createFanSession: createFanSession,
    pickFanCard: pickFanCard,
    createPileSession: createPileSession,
    selectPile: selectPile,
    drawClarifierCard: drawClarifierCard,
    getElementalDignity: getElementalDignity,
    synthesizeThreeCards: synthesizeThreeCards
  };

  app.Engine = engine;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = engine;
  }
})(typeof window !== 'undefined' ? window : globalThis);
