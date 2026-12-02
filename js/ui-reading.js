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

  function copyTextSafe(text) {
    if (root.navigator && root.navigator.clipboard && typeof root.navigator.clipboard.writeText === 'function') {
      return root.navigator.clipboard.writeText(text);
    }
    return new Promise(function (resolve, reject) {
      try {
        var ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
        resolve();
      } catch (err) {
        reject(err);
      }
    });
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
    var moodSelect = document.getElementById('journal-mood-select');
    var noteInput = document.getElementById('journal-note-input');

    var prefs = app.Storage.loadPrefs();
    toggleReversed.checked = prefs.allowReversed;

    var state = {
      mode: 'fan',
      spreadId: app.SPREADS[0].id,
      phase: 'idle', // idle | shuffling | picking | reading
      shuffleCount: 0,
      hasCut: false,
      preparedDeck: null,
      session: null,
      savedCurrent: false,
      uprightPreviewMap: {},
      shuffleTimer: null,
      flipTimers: [],
      domRefs: { slotsWrap: null, meaningWrap: null, fanInstruction: null, fanButtons: [] }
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
      if (state.phase !== 'idle') resetReading();
    }

    function clearFlipTimers() {
      state.flipTimers.forEach(function (t) { clearTimeout(t); });
      state.flipTimers = [];
    }

    function resetReading() {
      if (state.shuffleTimer) {
        clearTimeout(state.shuffleTimer);
        state.shuffleTimer = null;
      }
      clearFlipTimers();
      state.phase = 'idle';
      state.shuffleCount = 0;
      state.hasCut = false;
      state.preparedDeck = null;
      state.session = null;
      state.savedCurrent = false;
      state.uprightPreviewMap = {};
      state.domRefs = { slotsWrap: null, meaningWrap: null, fanInstruction: null, fanButtons: [] };
      stage.hidden = true;
      stage.replaceChildren();
      btnReset.hidden = true;
      btnShuffle.textContent = 'Xào bài & Bắt đầu';
    }

    function dealPreparedSession() {
      var allowRev = toggleReversed.checked;
      var deck = state.preparedDeck || app.Engine.cryptoShuffle(app.DECK);
      state.session = state.mode === 'piles'
        ? app.Engine.createPileSession(deck, state.spreadId, allowRev, null, true)
        : app.Engine.createFanSession(deck, state.spreadId, allowRev, null, true);
      state.phase = 'picking';
      btnShuffle.textContent = 'Xào lại bộ bài';
      renderFullStage();
    }

    function runShufflePulse(isExtra) {
      if (state.shuffleTimer) clearTimeout(state.shuffleTimer);
      if (!isExtra) {
        state.spreadId = spreadSelect.value;
        state.savedCurrent = false;
        state.uprightPreviewMap = {};
        state.shuffleCount = 0;
        state.hasCut = false;
      }
      state.shuffleCount++;
      state.preparedDeck = app.Engine.cryptoShuffle(state.preparedDeck || app.DECK);
      state.phase = 'shuffling';
      btnReset.hidden = false;
      stage.hidden = false;

      if (app.Sound) app.Sound.playShuffleWhisper();
      renderShufflingView(true);

      var reduced = root.matchMedia && root.matchMedia('(prefers-reduced-motion: reduce)').matches;
      state.shuffleTimer = setTimeout(function () {
        renderShufflingView(false);
      }, reduced ? 240 : 750);
    }

    function handleCutDeck() {
      state.preparedDeck = app.Engine.cutDeck(state.preparedDeck || app.DECK);
      state.hasCut = true;
      if (app.Sound) app.Sound.playPickChime();
      deps.showToast('Đã cắt bộ bài thành hai phần và nhập lại.');
      renderShufflingView(false);
    }

    function renderShufflingView(animating) {
      stage.replaceChildren();
      var bar = el('div', 'stage-status-bar');
      var statusMsg = animating
        ? ('Đang xào trộn 78 lá bài (nhịp #' + state.shuffleCount + ')...')
        : ('Đã xào ' + state.shuffleCount + ' nhịp' + (state.hasCut ? ' & cắt bài' : '') + '. Bạn có thể xào thêm, cắt bài hoặc bắt đầu rút.');
      bar.appendChild(el('p', 'stage-instruction', statusMsg));

      if (!animating) {
        var actions = el('div', 'stage-actions');
        var btnMore = el('button', 'btn btn-ghost', 'Xào thêm nhịp');
        btnMore.type = 'button';
        btnMore.addEventListener('click', function () { runShufflePulse(true); });

        var btnCut = el('button', 'btn btn-ghost', state.hasCut ? 'Cắt lại' : 'Cắt bộ bài');
        btnCut.type = 'button';
        btnCut.addEventListener('click', handleCutDeck);

        var btnDeal = el('button', 'btn btn-primary', state.mode === 'piles' ? 'Chia 3 tụ bài' : 'Trải quạt 78 lá');
        btnDeal.type = 'button';
        btnDeal.addEventListener('click', dealPreparedSession);

        actions.appendChild(btnMore);
        actions.appendChild(btnCut);
        actions.appendChild(btnDeal);
        bar.appendChild(actions);
      }
      stage.appendChild(bar);

      var wrap = el('div', 'shuffle-deck-visual');
      var stack = el('div', 'deck-stack' + (animating ? ' is-shuffling' : ''));
      stack.appendChild(el('div', 'deck-stack-layer'));
      stack.appendChild(el('div', 'deck-stack-layer'));
      stack.appendChild(el('div', 'deck-stack-layer'));
      wrap.appendChild(stack);
      stage.appendChild(wrap);
    }

    function handlePickFan(fanIdx) {
      if (!state.session || state.phase !== 'picking') return;
      var picked = app.Engine.pickFanCard(state.session, fanIdx);
      if (!picked) return;
      if (app.Sound) app.Sound.playPickChime();

      var fanBtn = state.domRefs.fanButtons[fanIdx];
      if (fanBtn) {
        fanBtn.classList.add('is-picked');
        fanBtn.disabled = true;
      }

      if (state.session.drawn.length === 3) {
        state.phase = 'reading';
        renderFullStage();
        return;
      }

      // Update status & slot in-place without resetting the fan's horizontal scroll position!
      var remain = 3 - state.session.drawn.length;
      if (state.domRefs.fanInstruction) {
        state.domRefs.fanInstruction.textContent =
          'Chạm vào bộ bài trải quạt để chọn thêm ' + remain + ' lá theo trực giác (' + state.session.drawn.length + '/3).';
      }
      refreshSlotsOnly(app.getSpreadById(state.spreadId));
    }

    function handleRandomRemainingFanPick() {
      if (!state.session || state.phase !== 'picking') return;
      var available = state.session.fanSlots.filter(function (s) { return !s.picked; });
      if (available.length === 0) return;
      var chosen = available[Math.floor(Math.random() * available.length)];
      handlePickFan(chosen.fanIndex);
    }

    function handleSelectPile(pileIdx) {
      if (!state.session || state.phase !== 'picking') return;
      var drawn = app.Engine.selectPile(state.session, pileIdx);
      if (!drawn) return;
      if (app.Sound) app.Sound.playPickChime();
      state.phase = 'reading';
      renderFullStage();
    }

    function flipCardAt(slotKey, flipperBtn) {
      if (!state.session) return;
      var target = slotKey === 3
        ? state.session.clarifier
        : (slotKey === 'shadow' ? state.session.shadowCard : state.session.drawn[slotKey]);
      if (!target || target.revealed) return;

      target.revealed = true;
      if (app.Sound) app.Sound.playFlipBowl(target.card.element);

      // Add .is-flipped on existing DOM node so CSS 3D rotateY transition actually animates!
      if (flipperBtn) {
        flipperBtn.classList.add('is-flipped');
        flipperBtn.setAttribute('aria-label', target.card.nameVi + (target.isReversed ? ' (Lá Ngược)' : ' (Lá Xuôi)') + ' — bấm để xem chi tiết');
      }

      var slotEl = flipperBtn && flipperBtn.closest('.spread-slot');
      if (slotEl) attachCaptionToSlot(slotEl, target, slotKey);

      refreshReadingDetails();
    }

    function flipAllMainCards() {
      if (!state.session || !state.domRefs.slotsWrap) return;
      clearFlipTimers();
      var changed = false;
      var slotNodes = state.domRefs.slotsWrap.children;

      state.session.drawn.forEach(function (item, idx) {
        if (!item.revealed) {
          item.revealed = true;
          changed = true;
          var slotEl = slotNodes[idx];
          var btn = slotEl ? slotEl.querySelector('.tarot-card-flipper') : null;
          if (btn) {
            var timer = setTimeout(function () {
              btn.classList.add('is-flipped');
              btn.setAttribute('aria-label', item.card.nameVi + (item.isReversed ? ' (Lá Ngược)' : ' (Lá Xuôi)') + ' — bấm để xem chi tiết');
              attachCaptionToSlot(slotEl, item, idx);
            }, idx * 140);
            state.flipTimers.push(timer);
          }
        }
      });

      if (changed && app.Sound) {
        app.Sound.playFlipBowl(state.session.drawn[0].card.element);
      }
      var doneTimer = setTimeout(refreshReadingDetails, 340);
      state.flipTimers.push(doneTimer);
    }

    function handleDrawClarifier(targetSlot) {
      if (!state.session || state.session.clarifier) return;
      var clarifier = app.Engine.drawClarifierCard(state.session, targetSlot);
      if (!clarifier) return;
      clarifier.revealed = true;
      if (app.Sound) app.Sound.playFlipBowl(clarifier.card.element);
      deps.showToast('Đã rút thêm 1 lá thông điệp bổ sung.');
      var spread = app.getSpreadById(state.spreadId);
      if (state.domRefs.slotsWrap) {
        var clHint = typeof clarifier.targetSlot === 'number'
          ? ('Làm rõ thêm cho: ' + spread.positions[clarifier.targetSlot].label)
          : 'Thông điệp bổ sung cho cả trải bài';
        var node = buildCardSlotNode(clarifier, 3, 'Lá Bổ Sung (+1)', clHint, 'is-clarifier-slot');
        var shadowNode = state.domRefs.slotsWrap.querySelector('.is-shadow-slot');
        if (shadowNode) state.domRefs.slotsWrap.insertBefore(node, shadowNode);
        else state.domRefs.slotsWrap.appendChild(node);
      }
      refreshReadingDetails();
    }

    function handleRevealShadow() {
      if (!state.session || state.session.shadowCard) return;
      var shadow = app.Engine.revealShadowCard(state.session);
      if (!shadow) return;
      if (app.Sound) app.Sound.playFlipBowl(shadow.card.element);
      deps.showToast('Đã lật Lá Đáy Bộ Bài (Năng lượng nền ẩn).');
      if (state.domRefs.slotsWrap) {
        state.domRefs.slotsWrap.appendChild(
          buildCardSlotNode(shadow, 'shadow', 'Lá Đáy Bộ Bài', 'Năng lượng nền ẩn dưới trải bài', 'is-shadow-slot')
        );
      }
      refreshReadingDetails();
    }

    function renderFanPicker() {
      var remain = 3 - state.session.drawn.length;
      var bar = el('div', 'stage-status-bar');
      var inst = el('p', 'stage-instruction', 'Chạm vào bộ bài trải quạt để chọn thêm ' + remain + ' lá theo trực giác (' + state.session.drawn.length + '/3).');
      state.domRefs.fanInstruction = inst;
      bar.appendChild(inst);

      var actions = el('div', 'stage-actions');
      var quickBtn = el('button', 'mini-link-btn', 'Chọn ngẫu nhiên 1 lá');
      quickBtn.type = 'button';
      var scrollLeftBtn = el('button', 'mini-link-btn', '← Trái');
      scrollLeftBtn.type = 'button';
      var scrollRightBtn = el('button', 'mini-link-btn', 'Phải →');
      scrollRightBtn.type = 'button';
      actions.appendChild(quickBtn);
      actions.appendChild(scrollLeftBtn);
      actions.appendChild(scrollRightBtn);
      bar.appendChild(actions);
      stage.appendChild(bar);

      var fanWrap = el('div', 'fan-wrapper');
      var rail = el('div', 'fan-rail');
      rail.setAttribute('role', 'group');
      rail.setAttribute('aria-label', '78 lá bài úp để bốc 3 lá');

      var total = state.session.fanSlots.length;
      state.domRefs.fanButtons = [];
      state.session.fanSlots.forEach(function (slot, idx) {
        var btn = el('button', 'fan-card-btn' + (slot.picked ? ' is-picked' : ''));
        btn.type = 'button';
        btn.disabled = slot.picked;
        btn.setAttribute('aria-label', 'Lá bài úp số ' + (idx + 1) + (slot.picked ? ' (đã chọn)' : ''));

        var norm = (idx / (total - 1)) - 0.5;
        btn.style.setProperty('--arc-y', Math.round(Math.pow(norm * 2, 2) * 16) + 'px');
        btn.style.setProperty('--arc-rot', (norm * 16).toFixed(2) + 'deg');
        btn.addEventListener('click', function () { handlePickFan(idx); });
        state.domRefs.fanButtons.push(btn);
        rail.appendChild(btn);
      });

      quickBtn.addEventListener('click', handleRandomRemainingFanPick);
      scrollLeftBtn.addEventListener('click', function () { rail.scrollBy({ left: -280, behavior: 'smooth' }); });
      scrollRightBtn.addEventListener('click', function () { rail.scrollBy({ left: 280, behavior: 'smooth' }); });

      fanWrap.appendChild(rail);
      stage.appendChild(fanWrap);

      // Center the 78-card fan on first deal
      requestAnimationFrame(function () {
        if (rail.scrollWidth > rail.clientWidth) {
          rail.scrollLeft = Math.floor((rail.scrollWidth - rail.clientWidth) / 2);
        }
      });

      state.domRefs.slotsWrap = el('div', 'spread-slots');
      stage.appendChild(state.domRefs.slotsWrap);
      refreshSlotsOnly(app.getSpreadById(state.spreadId));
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

    function attachCaptionToSlot(slotEl, item, slotKey) {
      var existing = slotEl.querySelector('.card-caption-bar');
      if (existing) existing.remove();

      var cap = el('div', 'card-caption-bar');
      cap.appendChild(el('span', 'card-caption-name', item.card.nameVi));
      var ctrl = el('div', 'card-caption-controls');
      ctrl.appendChild(el('span', 'orientation-pill' + (item.isReversed ? ' is-reversed' : ''), item.isReversed ? 'Lá Ngược' : 'Lá Xuôi'));

      if (item.isReversed) {
        var previewUpright = Boolean(state.uprightPreviewMap[slotKey]);
        var rotBtn = el('button', 'mini-link-btn', previewUpright ? 'Giữ chiều ngược' : 'Xoay xem tranh');
        rotBtn.type = 'button';
        rotBtn.addEventListener('click', function () {
          state.uprightPreviewMap[slotKey] = !state.uprightPreviewMap[slotKey];
          var front = slotEl.querySelector('.tarot-face-front');
          if (front) front.classList.toggle('is-upright-preview', state.uprightPreviewMap[slotKey]);
          rotBtn.textContent = state.uprightPreviewMap[slotKey] ? 'Giữ chiều ngược' : 'Xoay xem tranh';
        });
        ctrl.appendChild(rotBtn);
      }

      var zoomBtn = el('button', 'mini-link-btn', 'Soi chi tiết');
      zoomBtn.type = 'button';
      zoomBtn.addEventListener('click', function () { deps.openInspector(item.card, item.isReversed); });
      ctrl.appendChild(zoomBtn);

      cap.appendChild(ctrl);
      slotEl.appendChild(cap);
    }

    function buildCardSlotNode(item, slotKey, labelText, hintText, extraClass) {
      var slot = el('div', 'spread-slot' + (extraClass ? ' ' + extraClass : ''));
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

      var frontClass = 'tarot-face tarot-face-front' +
        (item.isReversed ? ' is-reversed' : '') +
        (state.uprightPreviewMap[slotKey] ? ' is-upright-preview' : '');
      var front = el('div', frontClass);
      front.appendChild(app.UICardView.createResilientCardImg(item.card, { highPriority: Boolean(item.revealed) }));
      flipper.appendChild(front);

      flipper.addEventListener('click', function () {
        if (!item.revealed) flipCardAt(slotKey, flipper);
        else deps.openInspector(item.card, item.isReversed);
      });

      frame.appendChild(flipper);
      slot.appendChild(frame);
      if (item.revealed) attachCaptionToSlot(slot, item, slotKey);
      return slot;
    }

    function refreshSlotsOnly(spread) {
      if (!state.domRefs.slotsWrap || !state.session) return;
      state.domRefs.slotsWrap.replaceChildren();
      for (var i = 0; i < 3; i++) {
        var pos = spread.positions[i];
        state.domRefs.slotsWrap.appendChild(buildCardSlotNode(state.session.drawn[i] || null, i, pos.label, pos.hint, ''));
      }
      if (state.session.clarifier) {
        var cl = state.session.clarifier;
        var clHint = typeof cl.targetSlot === 'number'
          ? ('Làm rõ thêm cho: ' + spread.positions[cl.targetSlot].label)
          : 'Thông điệp bổ sung cho cả trải bài';
        state.domRefs.slotsWrap.appendChild(buildCardSlotNode(cl, 3, 'Lá Bổ Sung (+1)', clHint, 'is-clarifier-slot'));
      }
      if (state.session.shadowCard) {
        state.domRefs.slotsWrap.appendChild(
          buildCardSlotNode(state.session.shadowCard, 'shadow', 'Lá Đáy Bộ Bài', 'Năng lượng nền ẩn dưới trải bài', 'is-shadow-slot')
        );
      }
    }

    function refreshReadingDetails() {
      var wrap = state.domRefs.meaningWrap;
      if (!wrap || !state.session) return;
      wrap.replaceChildren();

      var spread = app.getSpreadById(state.spreadId);
      var allMainRevealed = state.session.drawn.every(function (c) { return c.revealed; });

      var topInstruction = stage.querySelector('.stage-instruction');
      var topRevealBtn = stage.querySelector('#btn-flip-all');
      if (allMainRevealed) {
        if (topInstruction) {
          var pilePrefix = (state.session.mode === 'piles' && state.session.selectedPileIndex !== null)
            ? ('Đã chọn ' + app.PILES[state.session.selectedPileIndex].name + ' · ')
            : '';
          topInstruction.textContent = pilePrefix + 'Đã mở trọn 3 lá. Chọn góc nhìn (Tình cảm / Công việc / Nội tâm) hoặc rút thêm lá bổ sung.';
        }
        if (topRevealBtn) topRevealBtn.hidden = true;
      }

      var revealedItems = state.session.drawn.filter(function (c) { return c.revealed; });
      if (revealedItems.length > 0) {
        var mGrid = el('div', 'meaning-grid');
        state.session.drawn.forEach(function (item, idx) {
          if (item.revealed) {
            mGrid.appendChild(app.UICardView.buildMeaningBox(item, spread.positions[idx].label, {
              defaultContext: spread.contextHint || 'general'
            }));
          }
        });
        if (state.session.clarifier && state.session.clarifier.revealed) {
          var cl = state.session.clarifier;
          var clTag = typeof cl.targetSlot === 'number'
            ? ('Lá Bổ Sung · Cho ' + spread.positions[cl.targetSlot].label)
            : 'Lá Bổ Sung (+1 Thông Điệp)';
          mGrid.appendChild(app.UICardView.buildMeaningBox(cl, clTag, {
            isClarifier: true,
            defaultContext: spread.contextHint || 'general'
          }));
        }
        if (state.session.shadowCard && state.session.shadowCard.revealed) {
          mGrid.appendChild(app.UICardView.buildMeaningBox(state.session.shadowCard, 'Lá Đáy Bộ Bài · Năng Lượng Nền Ẩn', {
            isShadow: true,
            defaultContext: spread.contextHint || 'general'
          }));
        }
        wrap.appendChild(mGrid);
      }

      if (!allMainRevealed) return;

      if (!state.session.clarifier || !state.session.shadowCard) {
        var invite = el('div', 'clarifier-invite');
        var info = el('div');
        info.appendChild(el('strong', '', 'Mở rộng tầng sâu của trải bài (tùy chọn)'));
        info.appendChild(el('p', 'section-sub', 'Bạn có thể rút tối đa 1 lá bổ sung (+1 Clarifier) để làm rõ chi tiết, hoặc lật Lá Đáy Bộ Bài để nhìn dòng chảy nền ẩn.'));
        invite.appendChild(info);

        var clActions = el('div', 'clarifier-actions');
        if (!state.session.clarifier) {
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
        }
        if (!state.session.shadowCard) {
          var btnShadow = el('button', 'btn', 'Lật Lá Đáy Bộ Bài');
          btnShadow.type = 'button';
          btnShadow.addEventListener('click', handleRevealShadow);
          clActions.appendChild(btnShadow);
        }
        invite.appendChild(clActions);
        wrap.appendChild(invite);
      }

      var syn = app.Engine.synthesizeThreeCards(state.session.drawn, spread, state.session.clarifier, state.session.shadowCard);
      if (syn) {
        wrap.appendChild(app.UICardView.buildSynthesisSection(syn, {
          saved: state.savedCurrent,
          onSave: function () {
            noteInput.value = '';
            saveDialog.showModal();
          },
          onCopy: function () {
            var moon = app.Cosmic.getMoonPhase(new Date());
            var text = app.Engine.formatPlainTextSummary({
              spreadName: spread.name,
              positions: spread.positions,
              dateLabel: new Date().toLocaleDateString('vi-VN'),
              moonName: moon.name + ' (' + moon.illumination + '%)',
              intention: app.Storage.cleanText(intentionInput.value, 200),
              drawn: state.session.drawn,
              clarifier: state.session.clarifier,
              shadowCard: state.session.shadowCard,
              synthesis: syn
            });
            copyTextSafe(text)
              .then(function () { deps.showToast('Đã sao chép tóm tắt trải bài vào bộ nhớ tạm.'); })
              .catch(function () { deps.showToast('Không thể sao chép tự động trên trình duyệt này.'); });
          },
          onShare: (root.navigator && typeof root.navigator.share === 'function')
            ? function () {
                var moon = app.Cosmic.getMoonPhase(new Date());
                var text = app.Engine.formatPlainTextSummary({
                  spreadName: spread.name,
                  positions: spread.positions,
                  dateLabel: new Date().toLocaleDateString('vi-VN'),
                  moonName: moon.name + ' (' + moon.illumination + '%)',
                  intention: app.Storage.cleanText(intentionInput.value, 200),
                  drawn: state.session.drawn,
                  clarifier: state.session.clarifier,
                  shadowCard: state.session.shadowCard,
                  synthesis: syn
                });
                root.navigator.share({ title: 'Astraea · ' + spread.name, text: text }).catch(function () {});
              }
            : null,
          onExportPng: function (btnPng) {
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
              shadowCard: state.session.shadowCard,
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
          }
        }));
      }
    }

    function renderReadingView() {
      var spread = app.getSpreadById(state.spreadId);
      var allMainRevealed = state.session.drawn.every(function (c) { return c.revealed; });

      var bar = el('div', 'stage-status-bar');
      var pileNote = (state.session.mode === 'piles' && state.session.selectedPileIndex !== null)
        ? ('Đã chọn ' + app.PILES[state.session.selectedPileIndex].name + ' · ')
        : '';
      bar.appendChild(el('p', 'stage-instruction',
        allMainRevealed
          ? (pileNote + 'Đã mở trọn 3 lá.')
          : (pileNote + 'Chạm lần lượt từng lá để mở bài theo nhịp riêng của bạn.')
      ));

      var actions = el('div', 'stage-actions');
      var revealAllBtn = el('button', 'btn btn-primary', 'Mở cả 3 lá');
      revealAllBtn.id = 'btn-flip-all';
      revealAllBtn.type = 'button';
      revealAllBtn.hidden = allMainRevealed;
      revealAllBtn.addEventListener('click', flipAllMainCards);
      actions.appendChild(revealAllBtn);
      bar.appendChild(actions);
      stage.appendChild(bar);

      state.domRefs.slotsWrap = el('div', 'spread-slots');
      state.domRefs.meaningWrap = el('div');
      stage.appendChild(state.domRefs.slotsWrap);
      stage.appendChild(state.domRefs.meaningWrap);

      refreshSlotsOnly(spread);
      refreshReadingDetails();
    }

    function renderFullStage() {
      stage.replaceChildren();
      if (state.phase === 'picking') {
        if (state.mode === 'piles') renderPilePicker();
        else renderFanPicker();
      } else if (state.phase === 'reading') {
        renderReadingView();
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
          ? { id: state.session.clarifier.card.id, isReversed: state.session.clarifier.isReversed, targetSlot: state.session.clarifier.targetSlot }
          : null,
        shadowCard: state.session.shadowCard
          ? { id: state.session.shadowCard.card.id, isReversed: state.session.shadowCard.isReversed }
          : null
      }, app.DECK);

      if (saved) {
        state.savedCurrent = true;
        deps.showToast('Đã lưu trải bài vào Nhật Ký.');
        deps.onJournalUpdated();
        refreshReadingDetails();
      }
    });

    modeBtnFan.addEventListener('click', function () { setMode('fan'); });
    modeBtnPiles.addEventListener('click', function () { setMode('piles'); });
    toggleReversed.addEventListener('change', function () {
      var cur = app.Storage.loadPrefs();
      cur.allowReversed = toggleReversed.checked;
      app.Storage.savePrefs(cur);
    });
    btnShuffle.addEventListener('click', function () { runShufflePulse(false); });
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
