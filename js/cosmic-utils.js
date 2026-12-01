(function (root) {
  'use strict';
  var app = (root.TarotApp = root.TarotApp || {});

  var SYNODIC_MONTH = 29.530588853;
  var KNOWN_NEW_MOON_MS = Date.UTC(2000, 0, 6, 18, 14, 0);

  var MOON_PHASES = [
    {
      min: 0, max: 0.0625, name: 'Trăng Non',
      energy: 'Khoảng tối tĩnh lặng thích hợp để đặt ý niệm mới và lắng nghe điều chưa thành hình.'
    },
    {
      min: 0.0625, max: 0.1875, name: 'Trăng Lưỡi Liềm Đầu Tháng',
      energy: 'Ánh sáng mảnh vừa ló — hợp cho những bước thử nhỏ, tò mò và ươm mầm.'
    },
    {
      min: 0.1875, max: 0.3125, name: 'Trăng Bán Nguyệt Đầu Tháng',
      energy: 'Thời điểm đưa ý tưởng vượt qua do dự đầu tiên bằng hành động rõ nét.'
    },
    {
      min: 0.3125, max: 0.4375, name: 'Trăng Khuyết Đang Lên',
      energy: 'Mọi thứ đang đầy dần — nên tinh chỉnh chi tiết và giữ nhịp bền bỉ.'
    },
    {
      min: 0.4375, max: 0.5625, name: 'Trăng Tròn',
      energy: 'Ánh sáng tròn đầy soi rõ cả thành quả lẫn cảm xúc sâu kín; hợp để biết ơn và buông điều nặng lòng.'
    },
    {
      min: 0.5625, max: 0.6875, name: 'Trăng Khuyết Đang Tàn',
      energy: 'Năng lượng quay vào chia sẻ kinh nghiệm và thu gọn những việc dư thừa.'
    },
    {
      min: 0.6875, max: 0.8125, name: 'Trăng Bán Nguyệt Cuối Tháng',
      energy: 'Lúc thích hợp để dọn dẹp không gian, tha thứ chuyện cũ và khép lại vòng lặp mệt.'
    },
    {
      min: 0.8125, max: 1.0001, name: 'Trăng Tàn Cuối Chu Kỳ',
      energy: 'Nhịp nghỉ tự nhiên trước chu kỳ mới; ưu tiên giấc ngủ, sự im lặng và hồi sức.'
    }
  ];

  function getMoonPhase(dateInput) {
    var date = dateInput instanceof Date ? dateInput : new Date(dateInput || Date.now());
    var diffDays = (date.getTime() - KNOWN_NEW_MOON_MS) / 86400000;
    var cycles = diffDays / SYNODIC_MONTH;
    var ratio = cycles - Math.floor(cycles);
    if (ratio < 0) ratio += 1;

    var ageDays = ratio * SYNODIC_MONTH;
    var illumination = Math.round(((1 - Math.cos(2 * Math.PI * ratio)) / 2) * 100);

    var matched = MOON_PHASES[0];
    for (var i = 0; i < MOON_PHASES.length; i++) {
      if (ratio >= MOON_PHASES[i].min && ratio < MOON_PHASES[i].max) {
        matched = MOON_PHASES[i];
        break;
      }
    }
    if (ratio >= 0.968) matched = MOON_PHASES[0];

    var daysToFull = ratio <= 0.5
      ? (0.5 - ratio) * SYNODIC_MONTH
      : (1.5 - ratio) * SYNODIC_MONTH;
    var daysToNew = (1 - ratio) * SYNODIC_MONTH;

    return {
      ratio: ratio,
      ageDays: Number(ageDays.toFixed(1)),
      illumination: illumination,
      name: matched.name,
      energy: matched.energy,
      daysToFull: Number(daysToFull.toFixed(1)),
      daysToNew: Number(daysToNew.toFixed(1))
    };
  }

  /**
   * Deterministic daily anchor key YYYY-MM-DD in local time.
   */
  function getTodayKey(dateInput) {
    var d = dateInput instanceof Date ? dateInput : new Date();
    var y = d.getFullYear();
    var m = String(d.getMonth() + 1).padStart(2, '0');
    var day = String(d.getDate()).padStart(2, '0');
    return y + '-' + m + '-' + day;
  }

  function hashString(str) {
    var h = 2166136261;
    for (var i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function getDailyCardForDate(deck, dateKey) {
    if (!deck || deck.length === 0) return null;
    var h = hashString('astraea-daily:' + dateKey);
    var idx = h % deck.length;
    var isReversed = ((h >>> 8) % 100) < 22;
    return {
      dateKey: dateKey,
      card: deck[idx],
      isReversed: isReversed
    };
  }

  function sumDigits(num) {
    var s = 0;
    var n = Math.abs(Math.trunc(num));
    while (n > 0) {
      s += n % 10;
      n = Math.floor(n / 10);
    }
    return s;
  }

  function reduceToTarotNumber(total) {
    var n = total;
    while (n > 22) {
      n = sumDigits(n);
    }
    return n === 22 ? 0 : n;
  }

  function isValidCalendarDate(day, month, year) {
    if (!Number.isInteger(day) || !Number.isInteger(month) || !Number.isInteger(year)) return false;
    if (year < 1900 || year > 2100) return false;
    if (month < 1 || month > 12) return false;
    if (day < 1 || day > 31) return false;
    var test = new Date(Date.UTC(year, month - 1, day));
    return (
      test.getUTCFullYear() === year &&
      test.getUTCMonth() === month - 1 &&
      test.getUTCDate() === day
    );
  }

  function findMajorByNumber(deck, num) {
    var targetId = 'maj-' + String(num).padStart(2, '0');
    for (var i = 0; i < deck.length; i++) {
      if (deck[i].id === targetId) return deck[i];
    }
    return null;
  }

  /**
   * Classic Mary K. Greer Tarot Birth Card & Personal Year calculation.
   */
  function calculateBirthCards(day, month, year, deck, currentYear) {
    if (!isValidCalendarDate(day, month, year)) return null;

    var yearPart1 = Math.floor(year / 100);
    var yearPart2 = year % 100;
    var rawSum = day + month + yearPart1 + yearPart2;

    var primaryNum = reduceToTarotNumber(rawSum);
    var pairNums = [primaryNum];

    if (primaryNum === 19) {
      pairNums.push(10, 1);
    } else if (primaryNum >= 10 && primaryNum <= 21) {
      var reduced = sumDigits(primaryNum);
      if (reduced !== primaryNum) pairNums.push(reduced);
    } else if (primaryNum === 0) {
      pairNums.push(22);
    }

    var uniqueCards = [];
    var seen = {};
    for (var i = 0; i < pairNums.length; i++) {
      var mapped = pairNums[i] === 22 ? 0 : pairNums[i];
      if (!seen[mapped]) {
        seen[mapped] = true;
        var card = findMajorByNumber(deck, mapped);
        if (card) uniqueCards.push(card);
      }
    }

    var activeYear = Number.isInteger(currentYear) ? currentYear : new Date().getFullYear();
    var pyRaw = sumDigits(day) + sumDigits(month) + sumDigits(activeYear);
    var pyNum = reduceToTarotNumber(pyRaw);
    var personalYearCard = findMajorByNumber(deck, pyNum);

    return {
      rawSum: rawSum,
      birthCards: uniqueCards,
      personalYear: activeYear,
      personalYearNumber: pyNum,
      personalYearCard: personalYearCard
    };
  }

  /**
   * Quick 1-card crossroads directional energy without deterministic "AI verdict".
   */
  function evaluateCrossroads(card, isReversed) {
    if (!card) return null;
    var meaning = isReversed ? card.reversed : card.upright;
    var energyTag;
    var toneDetail;

    if (!isReversed && (card.element === 'fire' || card.element === 'air' || card.number === 1 || card.number === 19)) {
      energyTag = 'Thuận Dòng · Có Thể Mở Bước';
      toneDetail = 'Năng lượng của lá bài nghiêng về sự thông suốt và chủ động. Nếu lòng đã sáng, một bước thử nhỏ lúc này rất đáng cân nhắc.';
    } else if (isReversed || card.id === 'maj-02' || card.id === 'maj-09' || card.id === 'maj-12' || card.id === 'swords-04') {
      energyTag = 'Chậm Lại · Lắng Nghe Thêm';
      toneDetail = 'Tình huống gợi ý dành thêm thời gian quan sát và chăm sóc tâm thế bên trong trước khi chốt quyết định lớn.';
    } else {
      energyTag = 'Nhìn Sâu Hơn · Giữ Nhịp Vững';
      toneDetail = 'Năng lượng đang ở trạng thái trung hòa — mọi thứ tùy thuộc vào cách bạn giữ ranh giới và sự thành thật với nhu cầu thật của mình.';
    }

    return {
      energyTag: energyTag,
      toneDetail: toneDetail,
      meaning: meaning
    };
  }

  var cosmic = {
    SYNODIC_MONTH: SYNODIC_MONTH,
    getMoonPhase: getMoonPhase,
    getTodayKey: getTodayKey,
    getDailyCardForDate: getDailyCardForDate,
    isValidCalendarDate: isValidCalendarDate,
    calculateBirthCards: calculateBirthCards,
    evaluateCrossroads: evaluateCrossroads
  };

  app.Cosmic = cosmic;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = cosmic;
  }
})(typeof window !== 'undefined' ? window : globalThis);
