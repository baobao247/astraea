(function (root) {
  'use strict';
  var app = (root.TarotApp = root.TarotApp || {});

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  }

  /**
   * Creates an <img> with automatic retry backoff on transient HTTP/SW failures.
   */
  function createResilientCardImg(card, opts) {
    var options = opts || {};
    var img = document.createElement('img');
    img.src = card.image;
    img.alt = card.nameVi + ' (' + card.nameEn + ')';
    img.width = 500;
    img.height = 838;
    img.decoding = 'async';
    if (options.lazy) img.loading = 'lazy';
    if (options.highPriority) img.setAttribute('fetchpriority', 'high');

    var attempts = 0;
    img.addEventListener('error', function () {
      if (attempts < 2) {
        attempts++;
        var delay = attempts === 1 ? 350 : 900;
        setTimeout(function () {
          var sep = card.image.indexOf('?') === -1 ? '?' : '&';
          img.src = card.image + sep + 'retry=' + attempts + '_' + Date.now();
        }, delay);
      } else if (attempts === 2) {
        attempts++;
        img.src = 'assets/card-back.svg';
        img.classList.add('is-fallback-art');
      }
    });

    return img;
  }

  function buildMeaningBox(item, posTitle, options) {
    var opts = options || {};
    var box = el('article', 'meaning-card' +
      (opts.isClarifier ? ' is-clarifier' : '') +
      (opts.isShadow ? ' is-shadow' : ''));
    box.appendChild(el('span', 'meaning-pos-tag', posTitle));
    box.appendChild(el('h3', 'meaning-title', item.card.nameVi + ' · ' + item.card.nameEn));
    box.appendChild(el('p', 'meaning-subtitle',
      (item.card.arcana === 'major' ? 'Ẩn Chính ' + item.card.roman : app.SUIT_LABELS[item.card.suit]) +
      ' · Nguyên tố ' + app.ELEMENTS[item.card.element].nameVi
    ));

    box.appendChild(el('span', 'orientation-pill' + (item.isReversed ? ' is-reversed' : ''),
      item.isReversed ? 'Chiều Ngược · Năng lượng hướng vào trong' : 'Chiều Xuôi · Dòng chảy tự nhiên'));

    if (item.isReversed && app.REVERSAL_LENSES && item.card.revLens) {
      var lens = app.REVERSAL_LENSES[item.card.revLens];
      if (lens) {
        box.appendChild(el('p', 'reversal-lens-note', 'Lăng kính lá ngược: ' + lens.label + ' — ' + lens.hint));
      }
    }

    var m = item.isReversed ? item.card.reversed : item.card.upright;
    var kwWrap = el('div', 'keyword-row');
    m.keywords.forEach(function (kw) {
      kwWrap.appendChild(el('span', 'kw-chip', kw));
    });
    box.appendChild(kwWrap);
    box.appendChild(el('p', 'meaning-summary', m.summary));

    // Interactive Multi-Context switcher: Tổng quan / Tình cảm / Công việc / Nội tâm
    var activeCtx = opts.defaultContext || 'general';
    var ctxTabs = el('div', 'context-tabs');
    ctxTabs.setAttribute('role', 'group');
    ctxTabs.setAttribute('aria-label', 'Góc nhìn giải nghĩa lá ' + item.card.nameVi);

    var ctxBody = el('p', 'meaning-prose');
    var ctxChoices = [
      { key: 'general', label: 'Tổng quan' },
      { key: 'love', label: 'Tình cảm' },
      { key: 'work', label: 'Công việc' },
      { key: 'inner', label: 'Nội tâm' }
    ];

    function renderContextBody() {
      if (activeCtx === 'general') {
        ctxBody.textContent = m.message;
      } else {
        var customText = item.card.contexts && item.card.contexts[activeCtx];
        var revNote = item.isReversed
          ? ' (Ở chiều ngược, nhịp này có xu hướng chậm lại hoặc quay vào trong để bạn soi kỹ hơn.)'
          : '';
        ctxBody.textContent = (customText || m.message) + revNote;
      }
      Array.prototype.forEach.call(ctxTabs.children, function (btn) {
        var on = btn.dataset.ctx === activeCtx;
        btn.setAttribute('aria-pressed', String(on));
      });
    }

    ctxChoices.forEach(function (ch) {
      var b = el('button', 'ctx-pill-btn', ch.label);
      b.type = 'button';
      b.dataset.ctx = ch.key;
      b.addEventListener('click', function () {
        activeCtx = ch.key;
        renderContextBody();
      });
      ctxTabs.appendChild(b);
    });

    renderContextBody();
    box.appendChild(ctxTabs);
    box.appendChild(ctxBody);

    box.appendChild(el('p', 'meaning-symbol', 'Hình ảnh RWS: ' + item.card.symbolism));
    box.appendChild(el('p', 'meaning-question', 'Gợi ý chiêm nghiệm: ' + m.reflection));
    return box;
  }

  function buildSynthesisSection(syn, actionsConfig) {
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
      var clP = el('p', 'meaning-prose', syn.clarifierNote);
      clP.style.marginTop = '0.6rem';
      synBox.appendChild(clP);
    }
    if (syn.shadowNote) {
      var shP = el('p', 'meaning-prose', syn.shadowNote);
      shP.style.marginTop = '0.5rem';
      synBox.appendChild(shP);
    }

    var synGrid = el('div', 'synthesis-grid');
    var blocks = [
      { title: 'Ẩn Chính & Hành Trình Kẻ Khờ', body: syn.arcanaInsight },
      { title: 'Tứ Nguyên Tố & Bộ Bài Chiếm Ưu Thế', body: syn.elementalInsight },
      { title: 'Nhịp Xuôi / Ngược', body: syn.orientationInsight }
    ];
    if (syn.numerologyEcho) {
      blocks.push({ title: 'Số Học & Lá Hoàng Gia', body: syn.numerologyEcho });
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
    var btnSave = el('button', 'btn btn-primary', actionsConfig.saved ? 'Đã lưu vào Nhật Ký' : 'Lưu vào Nhật Ký');
    btnSave.type = 'button';
    btnSave.disabled = Boolean(actionsConfig.saved);
    btnSave.addEventListener('click', actionsConfig.onSave);

    var btnCopy = el('button', 'btn', 'Sao chép tóm tắt');
    btnCopy.type = 'button';
    btnCopy.addEventListener('click', actionsConfig.onCopy);

    var btnPng = el('button', 'btn', 'Tải Thẻ Thông Điệp (PNG)');
    btnPng.type = 'button';
    btnPng.addEventListener('click', function () { actionsConfig.onExportPng(btnPng); });

    foot.appendChild(btnSave);
    foot.appendChild(btnCopy);
    if (typeof actionsConfig.onShare === 'function') {
      var btnShare = el('button', 'btn', 'Chia sẻ');
      btnShare.type = 'button';
      btnShare.addEventListener('click', actionsConfig.onShare);
      foot.appendChild(btnShare);
    }
    foot.appendChild(btnPng);
    synBox.appendChild(foot);
    return synBox;
  }

  app.UICardView = {
    createResilientCardImg: createResilientCardImg,
    buildMeaningBox: buildMeaningBox,
    buildSynthesisSection: buildSynthesisSection
  };
})(typeof window !== 'undefined' ? window : globalThis);
