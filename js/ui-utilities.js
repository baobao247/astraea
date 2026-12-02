(function (root) {
  'use strict';
  var app = (root.TarotApp = root.TarotApp || {});

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  }

  function buildMoonSvg(ratio) {
    var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('width', '92');
    svg.setAttribute('height', '92');
    svg.setAttribute('viewBox', '0 0 100 100');
    svg.setAttribute('aria-hidden', 'true');

    var darkCircle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    darkCircle.setAttribute('cx', '50');
    darkCircle.setAttribute('cy', '50');
    darkCircle.setAttribute('r', '42');
    darkCircle.setAttribute('fill', '#141b30');
    darkCircle.setAttribute('stroke', '#d4af6a');
    darkCircle.setAttribute('stroke-width', '1.5');
    svg.appendChild(darkCircle);

    // Lit portion path using synodic ratio 0..1
    var phase = ratio;
    var r = 41;
    var cx = 50;
    var cy = 50;
    var waxing = phase <= 0.5;
    var k = Math.cos(2 * Math.PI * phase);
    var rx = Math.abs(k) * r;
    var sweepOuter = waxing ? 1 : 0;
    var sweepInner = (phase < 0.25 || (phase >= 0.5 && phase < 0.75)) ? (waxing ? 0 : 1) : (waxing ? 1 : 0);

    var litPath = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    var d = [
      'M', cx, cy - r,
      'A', r, r, 0, 0, sweepOuter, cx, cy + r,
      'A', Math.max(0.5, rx), r, 0, 0, sweepInner, cx, cy - r,
      'Z'
    ].join(' ');
    litPath.setAttribute('d', d);
    litPath.setAttribute('fill', '#ecd3a1');
    litPath.setAttribute('opacity', '0.92');
    svg.appendChild(litPath);

    return svg;
  }

  function initUtilitiesUI(deps) {
    renderDailyCard(deps);
    renderMoonPhase();
    initBirthCardCalculator(deps);
    initBreathingGuide();
    initCrossroadsWidget(deps);
  }

  function renderDailyCard(deps) {
    var mount = document.getElementById('daily-card-mount');
    var todayKey = app.Cosmic.getTodayKey(new Date());
    var saved = app.Storage.loadDailyRecord();
    var daily;

    if (saved && saved.dateKey === todayKey) {
      var found = app.getCardById(saved.cardId);
      if (found) {
        daily = {
          dateKey: todayKey,
          card: found,
          isReversed: saved.isReversed,
          flipped: Boolean(saved.flipped)
        };
      }
    }
    if (!daily) {
      var generated = app.Cosmic.getDailyCardForDate(app.DECK, todayKey);
      daily = {
        dateKey: todayKey,
        card: generated.card,
        isReversed: generated.isReversed,
        flipped: false
      };
      app.Storage.saveDailyRecord({
        dateKey: daily.dateKey,
        cardId: daily.card.id,
        isReversed: daily.isReversed,
        flipped: false
      });
    }

    function draw() {
      mount.replaceChildren();
      if (!daily.flipped) {
        var coverWrap = el('div', 'mini-card-result');
        var backBtn = el('button', 'btn btn-primary', 'Mở Lá Bài Hôm Nay (' + todayKey + ')');
        backBtn.type = 'button';
        backBtn.addEventListener('click', function () {
          daily.flipped = true;
          app.Storage.saveDailyRecord({
            dateKey: daily.dateKey,
            cardId: daily.card.id,
            isReversed: daily.isReversed,
            flipped: true
          });
          if (app.Sound) app.Sound.playFlipBowl(daily.card.element);
          draw();
        });
        coverWrap.appendChild(backBtn);
        mount.appendChild(coverWrap);
        return;
      }

      var box = el('div', 'mini-card-result');
      var thumb = el('div', 'mini-card-thumb' + (daily.isReversed ? ' is-reversed' : ''));
      thumb.appendChild(app.UICardView.createResilientCardImg(daily.card, { lazy: true }));
      box.appendChild(thumb);

      var info = el('div', '');
      info.style.flex = '1 1 220px';
      info.appendChild(el('h3', 'meaning-title', daily.card.nameVi));
      info.appendChild(el('p', 'meaning-subtitle', (daily.isReversed ? 'Lá Ngược · ' : 'Lá Xuôi · ') + daily.card.nameEn));
      var m = daily.isReversed ? daily.card.reversed : daily.card.upright;
      info.appendChild(el('p', 'meaning-prose', m.message));
      info.appendChild(el('p', 'meaning-question', m.reflection));

      var btnMore = el('button', 'mini-link-btn', 'Xem chi tiết lá bài');
      btnMore.type = 'button';
      btnMore.style.marginTop = '0.5rem';
      btnMore.addEventListener('click', function () {
        deps.openInspector(daily.card, daily.isReversed);
      });
      info.appendChild(btnMore);

      box.appendChild(info);
      mount.appendChild(box);
    }

    draw();
  }

  function renderMoonPhase() {
    var mount = document.getElementById('moon-phase-mount');
    var moon = app.Cosmic.getMoonPhase(new Date());
    mount.replaceChildren();

    var wrap = el('div', 'moon-widget');
    var svgWrap = el('div', 'moon-svg-wrap');
    svgWrap.appendChild(buildMoonSvg(moon.ratio));
    wrap.appendChild(svgWrap);

    var right = el('div');
    right.style.flex = '1 1 220px';
    right.appendChild(el('h3', 'meaning-title', moon.name));
    right.appendChild(el('p', 'meaning-prose', moon.energy));
    wrap.appendChild(right);
    mount.appendChild(wrap);

    var metrics = el('div', 'moon-metrics');
    [
      { label: 'Độ sáng', val: moon.illumination + '%' },
      { label: 'Tuổi trăng', val: moon.ageDays + ' / 29.5 ngày' },
      { label: 'Tới Trăng Tròn', val: moon.daysToFull + ' ngày' },
      { label: 'Tới Trăng Non', val: moon.daysToNew + ' ngày' }
    ].forEach(function (item) {
      var m = el('div', 'metric-box');
      m.appendChild(el('span', 'metric-label', item.label));
      m.appendChild(el('span', 'metric-val', item.val));
      metrics.appendChild(m);
    });
    mount.appendChild(metrics);
  }

  function initBirthCardCalculator(deps) {
    var form = document.getElementById('birth-card-form');
    var dayIn = document.getElementById('birth-day');
    var monthIn = document.getElementById('birth-month');
    var yearIn = document.getElementById('birth-year');
    var out = document.getElementById('birth-card-result');

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      out.replaceChildren();

      var d = parseInt(dayIn.value, 10);
      var m = parseInt(monthIn.value, 10);
      var y = parseInt(yearIn.value, 10);
      var res = app.Cosmic.calculateBirthCards(d, m, y, app.DECK);

      if (!res) {
        out.appendChild(el('p', 'meaning-prose', 'Ngày sinh chưa hợp lệ (kiểm tra lại ngày/tháng dương lịch và năm từ 1900–2100).'));
        return;
      }

      var list = el('div', 'birth-cards-list');
      res.birthCards.forEach(function (card, idx) {
        list.appendChild(buildMiniCardItem(
          card,
          idx === 0 ? 'Lá Bản Mệnh Chính' : 'Lá Đồng Hành Số Học',
          deps
        ));
      });
      if (res.personalYearCard) {
        list.appendChild(buildMiniCardItem(
          res.personalYearCard,
          'Lá Năm Cá Nhân ' + res.personalYear,
          deps
        ));
      }
      out.appendChild(list);
    });
  }

  function buildMiniCardItem(card, tag, deps) {
    var wrap = el('div', 'meaning-card');
    wrap.appendChild(el('span', 'meaning-pos-tag', tag));
    var inner = el('div', 'mini-card-result');

    var thumb = el('div', 'mini-card-thumb');
    thumb.style.width = '78px';
    thumb.appendChild(app.UICardView.createResilientCardImg(card, { lazy: true }));
    inner.appendChild(thumb);

    var txt = el('div');
    txt.style.flex = '1 1 130px';
    txt.appendChild(el('h4', 'meaning-title', card.nameVi));
    txt.appendChild(el('p', 'meaning-subtitle', card.archetype));
    var btn = el('button', 'mini-link-btn', 'Đọc chi tiết');
    btn.type = 'button';
    btn.style.marginTop = '0.45rem';
    btn.addEventListener('click', function () { deps.openInspector(card, false); });
    txt.appendChild(btn);

    inner.appendChild(txt);
    wrap.appendChild(inner);
    return wrap;
  }

  function initBreathingGuide() {
    var orb = document.getElementById('breath-orb');
    var phaseLabel = document.getElementById('breath-phase-label');
    var timerLabel = document.getElementById('breath-timer-label');
    var btnToggle = document.getElementById('btn-breath-toggle');
    var btnReset = document.getElementById('btn-breath-reset');

    var phases = [
      { key: 'inhale', label: 'Hít vào nhẹ nhàng...', secs: 4 },
      { key: 'hold', label: 'Giữ hơi thở êm...', secs: 4 },
      { key: 'exhale', label: 'Thở ra chậm rãi...', secs: 6 }
    ];

    var running = false;
    var phaseIdx = 0;
    var secLeft = phases[0].secs;
    var cycles = 0;
    var intervalId = null;

    function syncPhaseClass() {
      orb.className = 'breath-orb';
      if (running) {
        orb.classList.add('phase-' + phases[phaseIdx].key);
      }
    }

    function applyCounterUI() {
      if (running) {
        phaseLabel.textContent = phases[phaseIdx].label;
        timerLabel.textContent = secLeft + ' giây · Chu kỳ #' + (cycles + 1);
      } else {
        phaseLabel.textContent = 'Sẵn sàng lắng xuống';
        timerLabel.textContent = 'Chu kỳ 4s · 4s · 6s';
      }
      btnToggle.textContent = running ? 'Tạm dừng' : 'Bắt đầu thở';
    }

    function stopBreathing() {
      running = false;
      clearInterval(intervalId);
      intervalId = null;
      syncPhaseClass();
      applyCounterUI();
    }

    function tick() {
      secLeft--;
      if (secLeft <= 0) {
        phaseIdx = (phaseIdx + 1) % phases.length;
        if (phaseIdx === 0) cycles++;
        secLeft = phases[phaseIdx].secs;
        syncPhaseClass();
      }
      applyCounterUI();
    }

    btnToggle.addEventListener('click', function () {
      if (running) {
        stopBreathing();
        return;
      }
      running = true;
      phaseIdx = 0;
      secLeft = phases[0].secs;
      orb.className = 'breath-orb';
      applyCounterUI();
      if (typeof root.requestAnimationFrame === 'function') {
        root.requestAnimationFrame(function () {
          if (running) syncPhaseClass();
        });
      } else {
        syncPhaseClass();
      }
      intervalId = setInterval(tick, 1000);
    });

    btnReset.addEventListener('click', function () {
      cycles = 0;
      phaseIdx = 0;
      secLeft = phases[0].secs;
      stopBreathing();
    });

    document.addEventListener('visibilitychange', function () {
      if (document.hidden && running) {
        stopBreathing();
      }
    });
  }

  function initCrossroadsWidget(deps) {
    var btn = document.getElementById('btn-crossroads-draw');
    var mount = document.getElementById('crossroads-mount');

    btn.addEventListener('click', function () {
      var shuffled = app.Engine.cryptoShuffle(app.DECK);
      var card = shuffled[0];
      var allowRev = document.getElementById('toggle-reversed').checked;
      var isReversed = app.Engine.shouldReverse(allowRev, 0.25);
      var res = app.Cosmic.evaluateCrossroads(card, isReversed);

      if (app.Sound) app.Sound.playFlipBowl(card.element);
      mount.replaceChildren();

      var box = el('div', 'mini-card-result');
      var thumb = el('div', 'mini-card-thumb' + (isReversed ? ' is-reversed' : ''));
      thumb.appendChild(app.UICardView.createResilientCardImg(card, { highPriority: true }));
      box.appendChild(thumb);

      var info = el('div');
      info.style.flex = '1 1 260px';
      info.appendChild(el('span', 'orientation-pill' + (isReversed ? ' is-reversed' : ''), res.energyTag));
      info.appendChild(el('h3', 'meaning-title', card.nameVi + (isReversed ? ' (Ngược)' : '')));
      info.appendChild(el('p', 'meaning-summary', res.meaning.summary));
      info.appendChild(el('p', 'meaning-prose', res.toneDetail + ' ' + res.meaning.message));

      var more = el('button', 'mini-link-btn', 'Mở toàn bộ lá bài');
      more.type = 'button';
      more.style.marginTop = '0.45rem';
      more.addEventListener('click', function () { deps.openInspector(card, isReversed); });
      info.appendChild(more);

      box.appendChild(info);
      mount.appendChild(box);
    });
  }

  app.UIUtilities = { init: initUtilitiesUI };
})(typeof window !== 'undefined' ? window : globalThis);
