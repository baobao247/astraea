(function (root) {
  'use strict';
  var app = (root.TarotApp = root.TarotApp || {});

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  }

  function normalizeVi(str) {
    return String(str || '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd')
      .replace(/Đ/g, 'D')
      .toLowerCase();
  }

  function initLibraryAndJournal(deps) {
    initLibrary(deps);
    var journalApi = initJournal(deps);
    return {
      refreshJournal: journalApi.renderJournal
    };
  }

  function initLibrary(deps) {
    var searchInput = document.getElementById('lib-search');
    var suitFilter = document.getElementById('lib-suit-filter');
    var elFilter = document.getElementById('lib-element-filter');
    var grid = document.getElementById('library-grid');
    var countBadge = document.getElementById('library-count-label');

    function renderGrid() {
      var q = normalizeVi(searchInput.value.trim());
      var suitVal = suitFilter.value;
      var elVal = elFilter.value;

      var matches = app.DECK.filter(function (card) {
        if (suitVal !== 'all' && card.suit !== suitVal) return false;
        if (elVal !== 'all' && card.element !== elVal) return false;
        if (!q) return true;
        var hay = normalizeVi([
          card.nameVi,
          card.nameEn,
          card.archetype,
          card.symbolism,
          card.upright.keywords.join(' '),
          card.reversed.keywords.join(' ')
        ].join(' '));
        return hay.indexOf(q) !== -1;
      });

      countBadge.textContent = matches.length + ' lá';
      grid.replaceChildren();

      if (matches.length === 0) {
        grid.appendChild(el('p', 'empty-state', 'Không tìm thấy lá bài nào khớp từ khóa hiện tại.'));
        return;
      }

      var frag = document.createDocumentFragment();
      matches.forEach(function (card) {
        var btn = el('button', 'lib-card-btn');
        btn.type = 'button';

        var imgWrap = el('div', 'lib-card-img-wrap');
        imgWrap.appendChild(app.UICardView.createResilientCardImg(card, { lazy: true }));
        btn.appendChild(imgWrap);

        btn.appendChild(el('span', 'lib-card-name', card.nameVi));
        btn.appendChild(el('span', 'lib-card-meta',
          (card.arcana === 'major' ? card.roman + ' · Ẩn Chính' : card.nameEn) +
          ' · ' + app.ELEMENTS[card.element].nameVi
        ));

        btn.addEventListener('click', function () {
          deps.openInspector(card, false);
        });
        frag.appendChild(btn);
      });
      grid.appendChild(frag);
    }

    searchInput.addEventListener('input', renderGrid);
    suitFilter.addEventListener('change', renderGrid);
    elFilter.addEventListener('change', renderGrid);
    renderGrid();
  }

  function initJournal(deps) {
    var statsBox = document.getElementById('journal-stats');
    var listBox = document.getElementById('journal-list');
    var searchInput = document.getElementById('journal-search');
    var btnExport = document.getElementById('btn-export-json');
    var inputImport = document.getElementById('input-import-json');
    var confirmDialog = document.getElementById('confirm-delete-dialog');

    var pendingDeleteId = null;

    function entryMatchesQuery(entry, q) {
      if (!q) return true;
      var cardNames = entry.cards.map(function (ref) {
        var c = app.getCardById(ref.id);
        return c ? (c.nameVi + ' ' + c.nameEn) : '';
      }).join(' ');
      if (entry.clarifier) {
        var cc = app.getCardById(entry.clarifier.id);
        if (cc) cardNames += ' ' + cc.nameVi + ' ' + cc.nameEn;
      }
      if (entry.shadowCard) {
        var sc = app.getCardById(entry.shadowCard.id);
        if (sc) cardNames += ' ' + sc.nameVi + ' ' + sc.nameEn;
      }
      var hay = normalizeVi([entry.spreadName, entry.intention, entry.note, entry.mood, entry.moonPhase, cardNames].join(' '));
      return hay.indexOf(q) !== -1;
    }

    function renderJournal() {
      var entries = app.Storage.loadJournal(app.DECK);
      var stats = app.Storage.computeJournalStats(entries, app.DECK);
      var q = searchInput ? normalizeVi(searchInput.value.trim()) : '';
      var filtered = entries.filter(function (entry) { return entryMatchesQuery(entry, q); });

      statsBox.replaceChildren();
      var totalMetric = el('div', 'metric-box');
      totalMetric.appendChild(el('span', 'metric-label', 'Số lần trải bài đã lưu'));
      totalMetric.appendChild(el('span', 'metric-val', String(stats.totalReadings)));
      statsBox.appendChild(totalMetric);

      Object.keys(app.ELEMENTS).forEach(function (key) {
        var meta = app.ELEMENTS[key];
        var cnt = stats.elements[key] || 0;
        var pct = stats.totalCards > 0 ? Math.round((cnt / stats.totalCards) * 100) : 0;

        var box = el('div', 'metric-box');
        box.appendChild(el('span', 'metric-label', 'Nguyên tố ' + meta.nameVi));
        box.appendChild(el('span', 'metric-val', cnt + ' (' + pct + '%)'));

        var track = el('div', 'element-meter-track');
        var fill = el('div', 'element-meter-fill');
        fill.style.width = pct + '%';
        fill.style.backgroundColor = meta.color;
        track.appendChild(fill);
        box.appendChild(track);
        statsBox.appendChild(box);
      });

      listBox.replaceChildren();
      if (entries.length === 0) {
        listBox.appendChild(el('div', 'empty-state',
          'Chưa có trải bài nào được lưu. Sau khi trải 3 lá ở Tab Trải Bài, bạn có thể bấm "Lưu vào Nhật Ký" để giữ lại những khoảnh khắc đáng nhớ.'));
        return;
      }

      if (filtered.length === 0) {
        listBox.appendChild(el('div', 'empty-state', 'Không tìm thấy bản ghi nào khớp từ khóa tìm kiếm.'));
        return;
      }

      filtered.forEach(function (entry) {
        var item = el('article', 'journal-item');
        var head = el('div', 'journal-item-head');

        var leftHead = el('div');
        var dateTxt = new Date(entry.createdAt).toLocaleString('vi-VN', {
          dateStyle: 'medium',
          timeStyle: 'short'
        });
        leftHead.appendChild(el('strong', '', entry.spreadName || 'Trải 3 lá'));
        leftHead.appendChild(el('span', 'meaning-subtitle',
          ' · ' + dateTxt + (entry.moonPhase ? ' · ' + entry.moonPhase : '') + (entry.mood ? ' · Tâm trạng: ' + entry.mood : '')));
        head.appendChild(leftHead);

        var delBtn = el('button', 'mini-link-btn', 'Xóa');
        delBtn.type = 'button';
        delBtn.addEventListener('click', function () {
          pendingDeleteId = entry.id;
          confirmDialog.showModal();
        });
        head.appendChild(delBtn);
        item.appendChild(head);

        if (entry.intention) {
          item.appendChild(el('p', 'meaning-subtitle', 'Ý niệm: “' + entry.intention + '”'));
        }

        var cardsRow = el('div', 'journal-cards-row');
        entry.cards.forEach(function (ref) {
          var card = app.getCardById(ref.id);
          if (!card) return;
          var pill = el('button', 'journal-card-pill', card.nameVi + (ref.isReversed ? ' (Ngược)' : ''));
          pill.type = 'button';
          pill.addEventListener('click', function () { deps.openInspector(card, ref.isReversed); });
          cardsRow.appendChild(pill);
        });
        if (entry.clarifier) {
          var clCard = app.getCardById(entry.clarifier.id);
          if (clCard) {
            var clPill = el('button', 'journal-card-pill', '+1: ' + clCard.nameVi + (entry.clarifier.isReversed ? ' (Ngược)' : ''));
            clPill.type = 'button';
            clPill.addEventListener('click', function () { deps.openInspector(clCard, entry.clarifier.isReversed); });
            cardsRow.appendChild(clPill);
          }
        }
        if (entry.shadowCard) {
          var shCard = app.getCardById(entry.shadowCard.id);
          if (shCard) {
            var shPill = el('button', 'journal-card-pill', 'Đáy bộ bài: ' + shCard.nameVi + (entry.shadowCard.isReversed ? ' (Ngược)' : ''));
            shPill.type = 'button';
            shPill.addEventListener('click', function () { deps.openInspector(shCard, entry.shadowCard.isReversed); });
            cardsRow.appendChild(shPill);
          }
        }
        item.appendChild(cardsRow);

        var noteText = el('p', 'meaning-prose', entry.note || '(Chưa có ghi chú cá nhân)');
        item.appendChild(noteText);

        var replayBox = el('div', 'journal-replay-box');
        replayBox.hidden = true;

        var actRow = el('div', 'ritual-cta-row');
        var editBtn = el('button', 'mini-link-btn', 'Sửa ghi chú');
        editBtn.type = 'button';
        editBtn.addEventListener('click', function () {
          openInlineNoteEditor(item, entry, editBtn, noteText);
        });

        var replayBtn = el('button', 'mini-link-btn', 'Xem lại tổng luận');
        replayBtn.type = 'button';
        replayBtn.addEventListener('click', function () {
          var opening = replayBox.hidden;
          if (opening && replayBox.childElementCount === 0) {
            var spread = app.getSpreadById(entry.spreadId);
            var drawnObjs = entry.cards.map(function (ref, i) {
              return { card: app.getCardById(ref.id), isReversed: ref.isReversed, slotIndex: i };
            }).filter(function (x) { return Boolean(x.card); });
            var clObj = entry.clarifier && app.getCardById(entry.clarifier.id)
              ? { card: app.getCardById(entry.clarifier.id), isReversed: entry.clarifier.isReversed, targetSlot: entry.clarifier.targetSlot }
              : null;
            var shObj = entry.shadowCard && app.getCardById(entry.shadowCard.id)
              ? { card: app.getCardById(entry.shadowCard.id), isReversed: entry.shadowCard.isReversed }
              : null;
            var syn = app.Engine.synthesizeThreeCards(drawnObjs, spread, clObj, shObj);
            if (syn) {
              replayBox.appendChild(el('p', 'meaning-summary', syn.triadFlow));
              if (syn.clarifierNote) replayBox.appendChild(el('p', 'meaning-prose', syn.clarifierNote));
              if (syn.shadowNote) replayBox.appendChild(el('p', 'meaning-prose', syn.shadowNote));
              replayBox.appendChild(el('p', 'meaning-question', '“' + syn.closingWhisper + '”'));
            }
          }
          replayBox.hidden = !opening;
          replayBtn.textContent = opening ? 'Thu gọn tổng luận' : 'Xem lại tổng luận';
        });

        actRow.appendChild(editBtn);
        actRow.appendChild(replayBtn);
        item.appendChild(actRow);
        item.appendChild(replayBox);

        listBox.appendChild(item);
      });
    }

    function openInlineNoteEditor(container, entry, triggerBtn, noteNode) {
      triggerBtn.hidden = true;
      var form = el('form');
      form.className = 'inline-note-form';

      var ta = document.createElement('textarea');
      ta.rows = 3;
      ta.maxLength = 800;
      ta.className = 'input-control';
      ta.value = entry.note || '';
      ta.setAttribute('aria-label', 'Chỉnh sửa ghi chú chiêm nghiệm');
      form.appendChild(ta);

      var row = el('div', 'ritual-cta-row');
      var saveBtn = el('button', 'btn btn-primary', 'Cập nhật');
      saveBtn.type = 'submit';
      var cancelBtn = el('button', 'btn btn-ghost', 'Hủy');
      cancelBtn.type = 'button';
      row.appendChild(saveBtn);
      row.appendChild(cancelBtn);
      form.appendChild(row);

      cancelBtn.addEventListener('click', function () {
        container.replaceChild(noteNode, form);
        triggerBtn.hidden = false;
      });
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var updated = app.Storage.updateReadingNote(entry.id, ta.value, entry.mood, app.DECK);
        if (updated) {
          deps.showToast('Đã cập nhật ghi chú.');
          if (searchInput) {
      searchInput.addEventListener('input', renderJournal);
    }

    renderJournal();
        }
      });

      container.replaceChild(form, noteNode);
      ta.focus();
    }

    confirmDialog.addEventListener('close', function () {
      var val = confirmDialog.returnValue;
      confirmDialog.returnValue = '';
      if (val === 'confirm' && pendingDeleteId) {
        app.Storage.deleteReading(pendingDeleteId, app.DECK);
        deps.showToast('Đã xóa bản ghi khỏi Nhật Ký.');
        if (searchInput) {
      searchInput.addEventListener('input', renderJournal);
    }

    renderJournal();
      }
      pendingDeleteId = null;
    });

    btnExport.addEventListener('click', function () {
      var entries = app.Storage.loadJournal(app.DECK);
      var json = app.Storage.exportJournalPayload(entries);
      var blob = new Blob([json], { type: 'application/json;charset=utf-8' });
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url;
      a.download = 'astraea-tarot-journal-' + app.Cosmic.getTodayKey(new Date()) + '.json';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      deps.showToast('Đã xuất tệp sao lưu Nhật Ký.');
    });

    inputImport.addEventListener('change', function () {
      var file = inputImport.files && inputImport.files[0];
      inputImport.value = '';
      if (!file) return;
      var reader = new FileReader();
      reader.onload = function () {
        var check = app.Storage.parseAndValidateImport(String(reader.result || ''), app.DECK);
        if (!check.ok) {
          deps.showToast(check.error || 'Tệp không hợp lệ.');
          return;
        }
        var current = app.Storage.loadJournal(app.DECK);
        var seen = {};
        current.forEach(function (e) { seen[e.id] = true; });
        var added = 0;
        check.entries.forEach(function (e) {
          if (!seen[e.id]) {
            current.push(e);
            seen[e.id] = true;
            added++;
          }
        });
        current.sort(function (a, b) {
          return Date.parse(b.createdAt) - Date.parse(a.createdAt);
        });
        app.Storage.persistJournal(current);
        if (searchInput) {
      searchInput.addEventListener('input', renderJournal);
    }

    renderJournal();
        deps.showToast('Đã nhập thêm ' + added + ' bản ghi vào Nhật Ký.');
      };
      reader.readAsText(file);
    });

    if (searchInput) {
      searchInput.addEventListener('input', renderJournal);
    }

    renderJournal();
    return { renderJournal: renderJournal };
  }

  app.UILibraryJournal = { init: initLibraryAndJournal };
})(typeof window !== 'undefined' ? window : globalThis);
