(function (root) {
  'use strict';
  var app = (root.TarotApp = root.TarotApp || {});

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  }

  function installDialogLightDismissFallback() {
    if ('closedBy' in HTMLDialogElement.prototype) return;
    var outside = function (e, dialog) {
      var r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    document.querySelectorAll('dialog[closedby="any"]').forEach(function (dialog) {
      var pressedOutside = false;
      dialog.addEventListener('pointerdown', function (e) {
        pressedOutside = outside(e, dialog);
      });
      dialog.addEventListener('pointerup', function (e) {
        if (pressedOutside && outside(e, dialog)) dialog.close();
      });
    });
  }

  function createToastManager() {
    var toastNode = document.getElementById('toast-pill');
    var timer = null;
    return function showToast(msg) {
      if (!toastNode) return;
      toastNode.textContent = msg;
      toastNode.classList.add('is-visible');
      if (timer) clearTimeout(timer);
      timer = setTimeout(function () {
        toastNode.classList.remove('is-visible');
      }, 3200);
    };
  }

  function createInspectorController() {
    var dialog = document.getElementById('card-inspector-dialog');
    var titleEl = document.getElementById('inspector-title');
    var bodyEl = document.getElementById('inspector-body');

    dialog.addEventListener('close', function () {
      dialog.returnValue = '';
    });

    return function openInspector(card, isReversed) {
      if (!card) return;
      var flippedView = Boolean(isReversed);
      titleEl.textContent = card.nameVi + ' · ' + card.nameEn;

      function renderBody() {
        bodyEl.replaceChildren();
        var layout = el('div', 'inspector-layout');

        var artCol = el('div');
        var artBox = el('div', 'inspector-art' + (flippedView ? ' is-reversed' : ''));
        artBox.appendChild(app.UICardView.createResilientCardImg(card, { highPriority: true }));
        artCol.appendChild(artBox);

        var rotBtn = el('button', 'btn btn-ghost', flippedView ? 'Xem tranh chiều xuôi' : 'Xem chiều ngược');
        rotBtn.type = 'button';
        rotBtn.style.width = '100%';
        rotBtn.style.marginTop = '0.75rem';
        rotBtn.addEventListener('click', function () {
          flippedView = !flippedView;
          renderBody();
        });
        artCol.appendChild(rotBtn);
        layout.appendChild(artCol);

        var textCol = el('div');
        textCol.style.display = 'flex';
        textCol.style.flexDirection = 'column';
        textCol.style.gap = '0.8rem';

        textCol.appendChild(el('p', 'meaning-subtitle',
          (card.arcana === 'major' ? 'Ẩn Chính ' + card.roman : app.SUIT_LABELS[card.suit]) +
          ' · Nguyên tố ' + app.ELEMENTS[card.element].nameVi +
          ' · ' + card.astrology
        ));
        textCol.appendChild(el('p', 'meaning-summary', card.archetype));
        textCol.appendChild(el('p', 'meaning-symbol', 'Biểu tượng tranh RWS 1909: ' + card.symbolism));

        [
          { title: 'Chiều Xuôi', data: card.upright, reversed: false },
          { title: 'Chiều Ngược', data: card.reversed, reversed: true }
        ].forEach(function (sec) {
          var block = el('div', 'synthesis-block');
          block.appendChild(el('h4', '', sec.title + (flippedView === sec.reversed ? ' (Đang xem)' : '')));
          var kws = el('div', 'keyword-row');
          kws.style.marginBottom = '0.45rem';
          sec.data.keywords.forEach(function (k) { kws.appendChild(el('span', 'kw-chip', k)); });
          block.appendChild(kws);
          block.appendChild(el('p', '', sec.data.message));
          block.appendChild(el('p', 'meaning-question', sec.data.reflection));
          textCol.appendChild(block);
        });

        if (card.contexts && (card.contexts.love || card.contexts.work || card.contexts.inner)) {
          var ctxBlock = el('div', 'synthesis-block');
          ctxBlock.appendChild(el('h4', '', 'Ứng Dụng Theo Tình Huống'));
          if (card.contexts.love) ctxBlock.appendChild(el('p', '', '• Tình cảm: ' + card.contexts.love));
          if (card.contexts.work) ctxBlock.appendChild(el('p', '', '• Công việc: ' + card.contexts.work));
          if (card.contexts.inner) ctxBlock.appendChild(el('p', '', '• Nội tâm: ' + card.contexts.inner));
          if (app.REVERSAL_LENSES && card.revLens && app.REVERSAL_LENSES[card.revLens]) {
            var rl = app.REVERSAL_LENSES[card.revLens];
            ctxBlock.appendChild(el('p', 'reversal-lens-note', 'Lăng kính khi ngược: ' + rl.label + ' — ' + rl.hint));
          }
          textCol.appendChild(ctxBlock);
        }

        layout.appendChild(textCol);
        bodyEl.appendChild(layout);
      }

      renderBody();
      dialog.showModal();
    };
  }

  function initTabs() {
    var tabs = Array.prototype.slice.call(document.querySelectorAll('.main-tabs [role="tab"]'));
    var panels = Array.prototype.slice.call(document.querySelectorAll('[role="tabpanel"]'));

    function switchTab(targetName) {
      tabs.forEach(function (t) {
        var active = t.dataset.tab === targetName;
        t.setAttribute('aria-selected', String(active));
        t.tabIndex = active ? 0 : -1;
      });
      panels.forEach(function (p) {
        p.hidden = p.id !== 'panel-' + targetName;
      });
    }

    tabs.forEach(function (tab, idx) {
      tab.addEventListener('click', function () {
        switchTab(tab.dataset.tab);
      });
      tab.addEventListener('keydown', function (e) {
        var next = null;
        if (e.key === 'ArrowRight') next = tabs[(idx + 1) % tabs.length];
        else if (e.key === 'ArrowLeft') next = tabs[(idx - 1 + tabs.length) % tabs.length];
        else if (e.key === 'Home') next = tabs[0];
        else if (e.key === 'End') next = tabs[tabs.length - 1];
        if (next) {
          e.preventDefault();
          next.focus();
          switchTab(next.dataset.tab);
        }
      });
    });

    return switchTab;
  }

  function wireHubBackLink() {
    var hubLink = document.getElementById('hub-back-link');
    if (!hubLink) return;
    var proto = root.location && root.location.protocol;
    var host = root.location && root.location.hostname;
    var isLocal = proto === 'file:' || host === 'localhost' || host === '127.0.0.1' || host === '[::1]';
    hubLink.href = isLocal ? '../in4/index.html' : 'https://baobao247.github.io/in4/';
  }

  function bootstrap() {
    wireHubBackLink();
    installDialogLightDismissFallback();
    var showToast = createToastManager();
    var openInspector = createInspectorController();
    var switchTab = initTabs();

    var prefs = app.Storage.loadPrefs();
    var cosmos = app.CosmosCanvas.create(document.getElementById('cosmos-canvas'));
    cosmos.setPaused(prefs.motionPaused);

    var moonPill = document.getElementById('header-moon-pill');
    if (moonPill && app.Cosmic) {
      var moon = app.Cosmic.getMoonPhase(new Date());
      moonPill.textContent = moon.name + ' · ' + moon.illumination + '%';
    }

    var btnTextSize = document.getElementById('btn-toggle-text-size');
    var labelTextSize = document.getElementById('text-size-label');
    function syncReadingSize(isLarge) {
      document.documentElement.dataset.readingSize = isLarge ? 'large' : 'normal';
      if (btnTextSize) btnTextSize.setAttribute('aria-pressed', String(isLarge));
      if (labelTextSize) labelTextSize.textContent = isLarge ? 'Cỡ chữ: Lớn' : 'Cỡ chữ: Vừa';
    }
    syncReadingSize(prefs.readingSize === 'large');
    if (btnTextSize) {
      btnTextSize.addEventListener('click', function () {
        var nextLarge = document.documentElement.dataset.readingSize !== 'large';
        syncReadingSize(nextLarge);
        var p = app.Storage.loadPrefs();
        p.readingSize = nextLarge ? 'large' : 'normal';
        app.Storage.savePrefs(p);
      });
    }

    var btnMotion = document.getElementById('btn-toggle-motion');
    var labelMotion = document.getElementById('motion-btn-label');
    function syncMotionLabel() {
      labelMotion.textContent = cosmos.isPaused() ? 'Chạy bầu trời sao' : 'Dừng bầu trời sao';
    }
    syncMotionLabel();
    btnMotion.addEventListener('click', function () {
      var next = !cosmos.isPaused();
      cosmos.setPaused(next);
      var p = app.Storage.loadPrefs();
      p.motionPaused = next;
      app.Storage.savePrefs(p);
      syncMotionLabel();
    });

    var btnSound = document.getElementById('btn-toggle-sound');
    var labelSound = document.getElementById('sound-btn-label');
    function syncSoundUI(enabled) {
      btnSound.setAttribute('aria-pressed', String(enabled));
      labelSound.textContent = enabled ? 'Âm thanh: Bật' : 'Âm thanh: Tắt';
    }
    syncSoundUI(false);
    btnSound.addEventListener('click', function () {
      var next = app.Sound.setEnabled(!app.Sound.isEnabled());
      syncSoundUI(next);
    });

    var libJournal = app.UILibraryJournal.init({
      openInspector: openInspector,
      showToast: showToast
    });

    app.UIReading.init({
      openInspector: openInspector,
      showToast: showToast,
      switchTab: switchTab,
      onJournalUpdated: libJournal.refreshJournal
    });

    app.UIUtilities.init({
      openInspector: openInspector,
      showToast: showToast
    });

    if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.protocol === 'http:')) {
      navigator.serviceWorker.register('./sw.js').catch(function () {});
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootstrap);
  } else {
    bootstrap();
  }
})(typeof window !== 'undefined' ? window : globalThis);
