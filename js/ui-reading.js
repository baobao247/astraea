(function (root) {
  'use strict';
  var app = (root.TarotApp = root.TarotApp || {});

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  }

  function createPileEmblemSvg(kind) {
    var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('width', '26');
    svg.setAttribute('height', '26');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', '#d4af6a');
    svg.setAttribute('stroke-width', '1.5');
    svg.setAttribute('aria-hidden', 'true');

    var path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    if (kind === 'polaris') {
      path.setAttribute('d', 'M12 2l2.2 6.8L21 11l-6.8 2.2L12 20l-2.2-6.8L3 11l6.8-2.2Z');
    } else if (kind === 'crescent') {
      path.setAttribute('d', 'M15 3a9 9 0 1 0 6 15.6A7.5 7.5 0 0 1 15 3Z');
    } else {
      path.setAttribute('d', 'M12 12c2.5-2.5 6-1.5 6 1.5s-3 4.5-6 4.5-7-2.5-7-7 4-8 8.5-8 7.5 3.5 7.5 7.5');
    }
    svg.appendChild(path);
    return svg;
  }

  function initReadingUI(deps) {
    var spreadSelect = document.getElementById('spread-select');
    var intentionInput = document.getElementById('intention-input');
    var modeBtnFan = document.getElementById('mode-btn-fan');
    var modeBtnPiles = document.getElementById('mode-btn-piles');
    var toggleReversed = document.getElementById('toggle-reversed');
    var btnShuffle = document.getElementById('btn-start-shuffle');
    var btnReset = document.getElementById('btn-reset-reading');
    var btnQuickBreath = document.getElementById('btn-quick-breath');
    var stage = document.getElementById('reading-stage');

    var saveDialog = document.getElementById('save-journal-dialog');
    var saveForm = document.getElementById('save-journal-form');
    var moodSelect = document.getElementById('journal-mood-select');
    var noteInput = document.getElementById('journal-note-input');

    var prefs = app.Storage.loadPrefs();
    toggleReversed.checked = prefs.allowReversed;

    var state = {
      mode: 'fan',
      spreadId: app.SPREADS[0].id,
      phase: 'idle', // idle | shuffling | picking | reading
      session: null,
      savedCurrent: false,
      uprightPreviewMap: {},
      shuffleTimer: null
    };

    app.SPREADS.forEach(function (sp) {
      var opt = document.createElement('option');
      opt.value = sp.id;
      opt.textContent = sp.name;
      spreadSelect.appendChild(opt);
    });

    function setMode(nextMode) {
      state.mode = nextMode === 'piles' ? 'piles' : 'fan';
      modeBtnFan.setAttribute('aria-pressed', String(state.mode === 'fan'));
      modeBtnPiles.setAttribute('aria-pressed', String(state.mode === 'piles'));
      if (state.phase !== 'idle') {
        resetReading();
      }
    }

    function resetReading() {
      if (state.shuffleTimer) {
        clearTimeout(state.shuffleTimer);
        state.shuffleTimer = null;
      }
      state.phase = 'idle';
      state.session = null;
      state.savedCurrent = false;
      state.uprightPreviewMap = {};
      stage.hidden = true;
      stage.replaceChildren();
      btnReset.hidden = true;
      btnShuffle.textContent = 'Xào bài & Bắt đầu';
    }

    function beginShuffle() {
      if (state.shuffleTimer) clearTimeout(state.shuffleTimer);
      state.spreadId = spreadSelect.value;
      state.savedCurrent = false;
      state.uprightPreviewMap = {};
      state.phase = 'shuffling';
      btnReset.hidden = false;
      stage.hidden = false;

      if (app.Sound) app.Sound.playShuffleWhisper();
      renderStage();

      var reduced = root.matchMedia && root.matchMedia('(prefers-reduced-motion: reduce)').matches;
      var delay = reduced ? 280 : 1050;
      state.shuffleTimer = setTimeout(function () {
        var allowRev = toggleReversed.checked;
        state.session = state.mode === 'piles'
          ? app.Engine.createPileSession(app.DECK, state.spreadId, allowRev)
          : app.Engine.createFanSession(app.DECK, state.spreadId, allowRev);
        state.phase = 'picking';
        btnShuffle.textContent = 'Xào lại bộ bài';
        renderStage();
      }, delay);
    }

    function handlePickFan(fanIdx) {
      if (!state.session || state.phase !== 'picking') return;
      var picked = app.Engine.pickFanCard(state.session, fanIdx);
      if (!picked) return;
      if (app.Sound) app.Sound.playPickChime();

      if (state.session.drawn.length === 3) {
        state.phase = 'reading';
      }
      renderStage();
    }

    function handleSelectPile(pileIdx) {
      if (!state.session || state.phase !== 'picking') return;
      var drawn = app.Engine.selectPile(state.session, pileIdx);
      if (!drawn) return;
      if (app.Sound) app.Sound.playPickChime();
      state.phase = 'reading';
      renderStage();
    }

    function flipCardAt(slotIdx) {
      if (!state.session) return;
      var target = slotIdx === 3 ? state.session.clarifier : state.session.drawn[slotIdx];
      if (!target || target.revealed) return;
      target.revealed = true;
      if (app.Sound) app.Sound.playFlipBowl(target.card.element);
      renderStage();
    }

    function flipAllMainCards() {
      if (!state.session) return;
      var changed = false;
      state.session.drawn.forEach(function (item) {
        if (!item.revealed) {
          item.revealed = true;
          changed = true;
        }
      });
      if (changed && app.Sound) {
        app.Sound.playFlipBowl(state.session.drawn[0].card.element);
      }
      renderStage();
    }

    function handleDrawClarifier(targetSlot) {
      if (!state.session || state.session.clarifier) return;
      var clarifier = app.Engine.drawClarifierCard(state.session, targetSlot);
      if (!clarifier) return;
      clarifier.revealed = true;
      if (app.Sound) app.Sound.playFlipBowl(clarifier.card.element);
      deps.showToast('Đã rút thêm 1 lá thông điệp bổ sung.');
      renderStage();
    }

    function renderShufflingView() {
      var bar = el('div', 'stage-status-bar');
      bar.appendChild(el('p', 'stage-instruction', 'Đang xào trộn 78 lá bài theo nhịp ngẫu nhiên...'));
      stage.appendChild(bar);

      var wrap = el('div', 'shuffle-deck-visual');
      var stack = el('div', 'deck-stack is-shuffling');
      stack.appendChild(el('div', 'deck-stack-layer'));
      stack.appendChild(el('div', 'deck-stack-layer'));
      stack.appendChild(el('div', 'deck-stack-layer'));
      wrap.appendChild(stack);
      stage.appendChild(wrap);
    }

    function renderFanPicker() {
      var remain = 3 - state.session.drawn.length;
      var bar = el('div', 'stage-status-bar');
      bar.appendChild(el('p', 'stage-instruction', 'Chạm vào bộ bài trải quạt để chọn thêm ' + remain + ' lá theo trực giác (' + state.session.drawn.length + '/3).'));

      var actions = el('div', 'stage-actions');
      var scrollLeftBtn = el('button', 'mini-link-btn', '← Trái');
      scrollLeftBtn.type = 'button';
      var scrollRightBtn = el('button', 'mini-link-btn', 'Phải →');
      scrollRightBtn.type = 'button';
      actions.appendChild(scrollLeftBtn);
      actions.appendChild(scrollRightBtn);
      bar.appendChild(actions);
      stage.appendChild(bar);

      var fanWrap = el('div', 'fan-wrapper');
      var rail = el('div', 'fan-rail');
      rail.setAttribute('role', 'group');
      rail.setAttribute('aria-label', '78 lá bài úp để bốc 3 lá');

      var total = state.session.fanSlots.length;
      state.session.fanSlots.forEach(function (slot, idx) {
        var btn = el('button', 'fan-card-btn' + (slot.picked ? ' is-picked' : ''));
        btn.type = 'button';
        btn.disabled = slot.picked;
        btn.setAttribute('aria-label', 'Lá bài úp số ' + (idx + 1) + (slot.picked ? ' (đã chọn)' : ''));

        var norm = (idx / (total - 1)) - 0.5;
        var arcY = Math.round(Math.pow(norm * 2, 2) * 16);
        var arcRot = (norm * 16).toFixed(2) + 'deg';
        btn.style.setProperty('--arc-y', arcY + 'px');
        btn.style.setProperty('--arc-rot', arcRot);

        btn.addEventListener('click', function () { handlePickFan(idx); });
        rail.appendChild(btn);
      });

      scrollLeftBtn.addEventListener('click', function () {
        rail.scrollBy({ left: -280, behavior: 'smooth' });
      });
      scrollRightBtn.addEventListener('click', function () {
        rail.scrollBy({ left: 280, behavior: 'smooth' });
      });

      fanWrap.appendChild(rail);
      stage.appendChild(fanWrap);
      renderChosenSlots(app.getSpreadById(state.spreadId));
    }

    function renderPilePicker() {
      var bar = el('div', 'stage-status-bar');
      bar.appendChild(el('p', 'stage-instruction', '78 lá đã chia thành 3 tụ tách biệt. Hãy hít nhẹ và chọn 1 tụ bạn thấy có sự kết nối nhất.'));
      stage.appendChild(bar);

      var grid = el('div', 'piles-grid');
      app.PILES.forEach(function (pile, idx) {
        var btn = el('button', 'pile-btn');
        btn.type = 'button';
        btn.appendChild(createPileEmblemSvg(pile.emblem));

        var stack = el('div', 'pile-stack-art');
        stack.appendChild(el('span'));
        stack.appendChild(el('span'));
        stack.appendChild(el('span'));
        btn.appendChild(stack);

        btn.appendChild(el('span', 'pile-title', pile.name));
        btn.appendChild(el('span', 'pile-sub', pile.subtitle));
        btn.addEventListener('click', function () { handleSelectPile(idx); });
        grid.appendChild(btn);
      });
      stage.appendChild(grid);
    }

    function buildCardSlotNode(item, slotIndex, labelText, hintText) {
      var slot = el('div', 'spread-slot');
      slot.appendChild(el('span', 'slot-label', labelText));
      slot.appendChild(el('span', 'slot-hint', hintText));

      var frame = el('div', 'tarot-card-frame');
      if (!item) {
        frame.appendChild(el('div', 'tarot-card-placeholder', 'Chưa chọn lá này'));
        slot.appendChild(frame);
        return slot;
      }

      var flipper = el('button', 'tarot-card-flipper' + (item.revealed ? ' is-flipped' : ''));
      flipper.type = 'button';
      flipper.setAttribute('aria-label', item.revealed
        ? (item.card.nameVi + (item.isReversed ? ' (Lá Ngược)' : ' (Lá Xuôi)') + ' — bấm để xem chi tiết')
        : ('Lật lá bài ở vị trí ' + labelText));

      var back = el('div', 'tarot-face tarot-face-back');
      back.appendChild(el('span', 'flip-cue', 'Chạm để mở lá'));
      flipper.appendChild(back);

      var previewUpright = Boolean(state.uprightPreviewMap[slotIndex]);
      var frontClass = 'tarot-face tarot-face-front' +
        (item.isReversed ? ' is-reversed' : '') +
        (previewUpright ? ' is-upright-preview' : '');
      var front = el('div', frontClass);

      var img = document.createElement('img');
      img.src = item.card.image;
      img.alt = item.card.nameVi + ' (' + item.card.nameEn + ')';
      img.width = 500;
      img.height = 838;
      img.decoding = 'async';
      if (item.revealed) img.setAttribute('fetchpriority', 'high');
      front.appendChild(img);
      flipper.appendChild(front);

      flipper.addEventListener('click', function () {
        if (!item.revealed) {
          flipCardAt(slotIndex);
        } else {
          deps.openInspector(item.card, item.isReversed);
        }
      });

      frame.appendChild(flipper);
      slot.appendChild(frame);

      if (item.revealed) {
        var cap = el('div', 'card-caption-bar');
        cap.appendChild(el('span', 'card-caption-name', item.card.nameVi));
        var ctrl = el('div', 'card-caption-controls');

        var badge = el('span', 'orientation-pill' + (item.isReversed ? ' is-reversed' : ''), item.isReversed ? 'Lá Ngược' : 'Lá Xuôi');
        ctrl.appendChild(badge);

        if (item.isReversed) {
          var rotBtn = el('button', 'mini-link-btn', previewUpright ? 'Giữ chiều ngược' : 'Xoay xem tranh');
          rotBtn.type = 'button';
          rotBtn.addEventListener('click', function () {
            state.uprightPreviewMap[slotIndex] = !state.uprightPreviewMap[slotIndex];
            renderStage();
          });
          ctrl.appendChild(rotBtn);
        }

        var zoomBtn = el('button', 'mini-link-btn', 'Soi chi tiết');
        zoomBtn.type = 'button';
        zoomBtn.addEventListener('click', function () {
          deps.openInspector(item.card, item.isReversed);
        });
        ctrl.appendChild(zoomBtn);

        cap.appendChild(ctrl);
        slot.appendChild(cap);
      }

      return slot;
    }

    function renderChosenSlots(spread) {
      var grid = el('div', 'spread-slots');
      for (var i = 0; i < 3; i++) {
        var pos = spread.positions[i];
        var item = state.session.drawn[i] || null;
        grid.appendChild(buildCardSlotNode(item, i, pos.label, pos.hint));
      }
      if (state.session.clarifier) {
        var cl = state.session.clarifier;
        var clHint = typeof cl.targetSlot === 'number'
          ? ('Làm rõ thêm cho: ' + spread.positions[cl.targetSlot].label)
          : 'Thông điệp bổ sung cho cả trải bài';
        grid.appendChild(buildCardSlotNode(cl, 3, 'Lá Bổ Sung (+1)', clHint));
      }
      stage.appendChild(grid);
    }

    function buildMeaningBox(item, posTitle, isClarifier) {
      var box = el('article', 'meaning-card' + (isClarifier ? ' is-clarifier' : ''));
      box.appendChild(el('span', 'meaning-pos-tag', posTitle));
      box.appendChild(el('h3', 'meaning-title', item.card.nameVi + ' · ' + item.card.nameEn));
      box.appendChild(el('p', 'meaning-subtitle',
        (item.card.arcana === 'major' ? 'Ẩn Chính ' + item.card.roman : app.SUIT_LABELS[item.card.suit]) +
        ' · Nguyên tố ' + app.ELEMENTS[item.card.element].nameVi
      ));
      box.appendChild(el('span', 'orientation-pill' + (item.isReversed ? ' is-reversed' : ''),
        item.isReversed ? 'Chiều Ngược · Năng lượng hướng vào trong' : 'Chiều Xuôi · Dòng chảy tự nhiên'));

      var m = item.isReversed ? item.card.reversed : item.card.upright;
      var kwWrap = el('div', 'keyword-row');
      m.keywords.forEach(function (kw) {
        kwWrap.appendChild(el('span', 'kw-chip', kw));
      });
      box.appendChild(kwWrap);
      box.appendChild(el('p', 'meaning-summary', m.summary));
      box.appendChild(el('p', 'meaning-prose', m.message));
      box.appendChild(el('p', 'meaning-symbol', 'Hình ảnh lá bài: ' + item.card.symbolism));
      box.appendChild(el('p', 'meaning-question', 'Gợi ý chiêm nghiệm: ' + m.reflection));
      return box;
    }

    function renderReadingOutcome() {
      var spread = app.getSpreadById(state.spreadId);
      var allMainRevealed = state.session.drawn.every(function (c) { return c.revealed; });

      var bar = el('div', 'stage-status-bar');
      var pileNote = (state.session.mode === 'piles' && state.session.selectedPileIndex !== null)
        ? ('Đã chọn ' + app.PILES[state.session.selectedPileIndex].name + ' · ')
        : '';
      bar.appendChild(el('p', 'stage-instruction',
        allMainRevealed
          ? (pileNote + 'Đã mở trọn 3 lá. Chạm từng lá để soi tranh lớn hơn hoặc rút thêm 1 lá bổ sung.')
          : (pileNote + 'Chạm lần lượt từng lá để mở bài theo nhịp riêng của bạn.')
      ));

      if (!allMainRevealed) {
        var actions = el('div', 'stage-actions');
        var revealAllBtn = el('button', 'btn btn-primary', 'Mở cả 3 lá');
        revealAllBtn.type = 'button';
        revealAllBtn.addEventListener('click', flipAllMainCards);
        actions.appendChild(revealAllBtn);
        bar.appendChild(actions);
      }
      stage.appendChild(bar);

      renderChosenSlots(spread);

      var revealedItems = state.session.drawn.filter(function (c) { return c.revealed; });
      if (revealedItems.length > 0) {
        var mGrid = el('div', 'meaning-grid');
        state.session.drawn.forEach(function (item, idx) {
          if (item.revealed) {
            mGrid.appendChild(buildMeaningBox(item, spread.positions[idx].label, false));
          }
        });
        if (state.session.clarifier && state.session.clarifier.revealed) {
          var cl = state.session.clarifier;
          var clTag = typeof cl.targetSlot === 'number'
            ? ('Lá Bổ Sung · Cho ' + spread.positions[cl.targetSlot].label)
            : 'Lá Bổ Sung (+1 Thông Điệp)';
          mGrid.appendChild(buildMeaningBox(cl, clTag, true));
        }
        stage.appendChild(mGrid);
      }

      if (!allMainRevealed) return;

      // Optional +1 Clarifier invite (strict One-Card Limit)
      if (!state.session.clarifier) {
        var invite = el('div', 'clarifier-invite');
        var info = el('div');
        info.appendChild(el('strong', '', 'Muốn nghe thêm một lời thì thầm? (+1 Lá Bổ Sung)'));
        info.appendChild(el('p', 'section-sub', 'Theo quy tắc giữ tinh khiết của Tarot, bạn có thể rút tối đa 1 lá bổ sung cho cả trải bài hoặc làm rõ riêng một lá.'));
        invite.appendChild(info);

        var clActions = el('div', 'clarifier-actions');
        var btnAll = el('button', 'btn btn-primary', '+1 Lá cho cả trải bài');
        btnAll.type = 'button';
        btnAll.addEventListener('click', function () { handleDrawClarifier(null); });
        clActions.appendChild(btnAll);

        for (var k = 0; k < 3; k++) {
          (function (idx) {
            var btnOne = el('button', 'btn btn-ghost', 'Làm rõ ' + spread.positions[idx].label);
            btnOne.type = 'button';
            btnOne.addEventListener('click', function () { handleDrawClarifier(idx); });
            clActions.appendChild(btnOne);
          })(k);
        }
        invite.appendChild(clActions);
        stage.appendChild(invite);
      }

      // 3-Card Synthesis
      var syn = app.Engine.synthesizeThreeCards(state.session.drawn, spread, state.session.clarifier);
      if (syn) {
        var synBox = el('section', 'synthesis-panel');
        var sHead = el('div', 'synthesis-header');
        var headText = el('div');
        headText.appendChild(el('p', 'eyebrow', 'Tổng Luận Mạch 3 Lá · Elemental Dignities'));
        headText.appendChild(el('h3', 'section-title', 'Bức Tranh Chung Của Trải Bài'));
        sHead.appendChild(headText);

        var elBadges = el('div', 'element-badges');
        Object.keys(syn.elementCounts).forEach(function (key) {
          var cnt = syn.elementCounts[key];
          if (cnt > 0) {
            var badge = el('span', 'el-badge');
            var dot = el('span', 'el-dot');
            dot.style.backgroundColor = app.ELEMENTS[key].color;
            badge.appendChild(dot);
            badge.appendChild(document.createTextNode(app.ELEMENTS[key].nameVi + ': ' + cnt));
            elBadges.appendChild(badge);
          }
        });
        sHead.appendChild(elBadges);
        synBox.appendChild(sHead);

        synBox.appendChild(el('p', 'meaning-summary', syn.triadFlow));
        if (syn.clarifierNote) {
          synBox.appendChild(el('p', 'meaning-prose', syn.clarifierNote));
        }

        var synGrid = el('div', 'synthesis-grid');
        var blocks = [
          { title: 'Ẩn Chính & Chiều Sâu', body: syn.arcanaInsight },
          { title: 'Tương Tác Tứ Nguyên Tố', body: syn.elementalInsight },
          { title: 'Nhịp Xuôi / Ngược', body: syn.orientationInsight }
        ];
        if (syn.numerologyEcho) {
          blocks.push({ title: 'Tiếng Vọng Số Học', body: syn.numerologyEcho });
        }
        blocks.forEach(function (b) {
          var card = el('div', 'synthesis-block');
          card.appendChild(el('h4', '', b.title));
          card.appendChild(el('p', '', b.body));
          synGrid.appendChild(card);
        });
        synBox.appendChild(synGrid);

        synBox.appendChild(el('blockquote', 'closing-whisper', '“' + syn.closingWhisper + '”'));

        var foot = el('div', 'reading-footer-actions');
        var btnSave = el('button', 'btn btn-primary', state.savedCurrent ? 'Đã lưu vào Nhật Ký' : 'Lưu vào Nhật Ký');
        btnSave.type = 'button';
        btnSave.disabled = state.savedCurrent;
        btnSave.addEventListener('click', function () {
          noteInput.value = '';
          saveDialog.showModal();
        });

        var btnPng = el('button', 'btn', 'Tải Thẻ Thông Điệp (PNG)');
        btnPng.type = 'button';
        btnPng.addEventListener('click', function () {
          var moon = app.Cosmic.getMoonPhase(new Date());
          btnPng.disabled = true;
          app.Keepsake.exportReadingPng({
            spreadName: spread.name,
            positions: spread.positions,
            dateKey: app.Cosmic.getTodayKey(new Date()),
            dateLabel: new Date().toLocaleDateString('vi-VN'),
            moonName: moon.name + ' (' + moon.illumination + '%)',
            intention: app.Storage.cleanText(intentionInput.value, 200),
            drawn: state.session.drawn,
            clarifier: state.session.clarifier,
            triadFlow: syn.triadFlow,
            closingWhisper: syn.closingWhisper
          }).then(function (res) {
            deps.showToast(res.mode === 'fallback-text'
              ? 'Đã tải thẻ thông điệp (chế độ chữ an toàn khi mở qua file://).'
              : 'Đã tải thẻ thông điệp PNG.');
          }).catch(function () {
            deps.showToast('Không thể xuất ảnh trong lúc này.');
          }).finally(function () {
            btnPng.disabled = false;
          });
        });

        foot.appendChild(btnSave);
        foot.appendChild(btnPng);
        synBox.appendChild(foot);
        stage.appendChild(synBox);
      }
    }

    function renderStage() {
      stage.replaceChildren();
      if (state.phase === 'shuffling') {
        renderShufflingView();
      } else if (state.phase === 'picking') {
        if (state.mode === 'piles') renderPilePicker();
        else renderFanPicker();
      } else if (state.phase === 'reading') {
        renderReadingOutcome();
      }
    }

    saveDialog.addEventListener('close', function () {
      var val = saveDialog.returnValue;
      saveDialog.returnValue = '';
      if (val !== 'save' || !state.session || state.savedCurrent) return;

      var spread = app.getSpreadById(state.spreadId);
      var moon = app.Cosmic.getMoonPhase(new Date());
      var saved = app.Storage.saveReading({
        mode: state.session.mode,
        spreadId: spread.id,
        spreadName: spread.name,
        moonPhase: moon.name,
        intention: intentionInput.value,
        note: noteInput.value,
        mood: moodSelect.value,
        cards: state.session.drawn.map(function (c) {
          return { id: c.card.id, isReversed: c.isReversed };
        }),
        clarifier: state.session.clarifier
          ? {
              id: state.session.clarifier.card.id,
              isReversed: state.session.clarifier.isReversed,
              targetSlot: state.session.clarifier.targetSlot
            }
          : null
      }, app.DECK);

      if (saved) {
        state.savedCurrent = true;
        deps.showToast('Đã lưu trải bài vào Nhật Ký.');
        deps.onJournalUpdated();
        renderStage();
      }
    });

    modeBtnFan.addEventListener('click', function () { setMode('fan'); });
    modeBtnPiles.addEventListener('click', function () { setMode('piles'); });
    toggleReversed.addEventListener('change', function () {
      var cur = app.Storage.loadPrefs();
      cur.allowReversed = toggleReversed.checked;
      app.Storage.savePrefs(cur);
    });
    btnShuffle.addEventListener('click', beginShuffle);
    btnReset.addEventListener('click', resetReading);
    btnQuickBreath.addEventListener('click', function () {
      deps.switchTab('utilities');
      var breathBtn = document.getElementById('btn-breath-toggle');
      if (breathBtn) breathBtn.focus();
    });

    return { resetReading: resetReading };
  }

  app.UIReading = { init: initReadingUI };
})(typeof window !== 'undefined' ? window : globalThis);
