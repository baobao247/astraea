(function (root) {
  'use strict';
  var app = (root.TarotApp = root.TarotApp || {});

  function wrapLines(ctx, text, maxWidth) {
    var words = String(text || '').split(/\s+/);
    var lines = [];
    var current = '';
    for (var i = 0; i < words.length; i++) {
      var next = current ? current + ' ' + words[i] : words[i];
      if (ctx.measureText(next).width > maxWidth && current) {
        lines.push(current);
        current = words[i];
      } else {
        current = next;
      }
    }
    if (current) lines.push(current);
    return lines;
  }

  function loadImage(src) {
    return new Promise(function (resolve, reject) {
      var img = new Image();
      img.onload = function () { resolve(img); };
      img.onerror = function () { reject(new Error('Image load failed')); };
      img.src = src;
    });
  }

  function drawStarryBackdrop(ctx, w, h) {
    var grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, '#0f162b');
    grad.addColorStop(0.55, '#080b16');
    grad.addColorStop(1, '#05070e');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Subtle brass double border
    ctx.strokeStyle = 'rgba(212, 175, 106, 0.55)';
    ctx.lineWidth = 2;
    ctx.strokeRect(28, 28, w - 56, h - 56);
    ctx.strokeStyle = 'rgba(212, 175, 106, 0.25)';
    ctx.lineWidth = 1;
    ctx.strokeRect(38, 38, w - 76, h - 76);

    for (var i = 0; i < 95; i++) {
      var sx = ((i * 197 + 41) % (w - 90)) + 45;
      var sy = ((i * 313 + 73) % (h - 90)) + 45;
      var r = (i % 4 === 0) ? 1.8 : 1.0;
      ctx.fillStyle = i % 5 === 0 ? 'rgba(237, 214, 164, 0.55)' : 'rgba(225, 232, 248, 0.35)';
      ctx.beginPath();
      ctx.arc(sx, sy, r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function drawCardPlaceholder(ctx, x, y, w, h, title) {
    ctx.fillStyle = '#11172a';
    ctx.fillRect(x, y, w, h);
    ctx.strokeStyle = '#d4af6a';
    ctx.lineWidth = 2;
    ctx.strokeRect(x, y, w, h);
    ctx.fillStyle = '#edd6a4';
    ctx.font = '600 22px Georgia, serif';
    ctx.textAlign = 'center';
    var lines = wrapLines(ctx, title, w - 24);
    lines.forEach(function (line, idx) {
      ctx.fillText(line, x + w / 2, y + h / 2 + idx * 28);
    });
  }

  function renderKeepsakeCanvas(payload, withImages) {
    var w = 1080;
    var h = 1680;
    var canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    var ctx = canvas.getContext('2d');

    drawStarryBackdrop(ctx, w, h);

    ctx.textAlign = 'center';
    ctx.fillStyle = '#d4af6a';
    ctx.font = '600 20px monospace';
    ctx.fillText('ASTRAEA · TAROT SANCTUARY', w / 2, 92);

    ctx.fillStyle = '#f4eee2';
    ctx.font = '700 46px Georgia, serif';
    ctx.fillText(payload.spreadName || 'Trải Bài Ba Lá', w / 2, 152);

    ctx.fillStyle = '#a5aec2';
    ctx.font = '400 22px sans-serif';
    ctx.fillText(payload.dateLabel + '  ·  ' + (payload.moonName || ''), w / 2, 196);

    var cards = payload.drawn || [];
    var cardW = 260;
    var cardH = 436;
    var gap = 46;
    var startX = (w - (cardW * 3 + gap * 2)) / 2;
    var cardY = 260;

    return Promise.all(cards.map(function (item) {
      return withImages ? loadImage(item.card.image).catch(function () { return null; }) : Promise.resolve(null);
    })).then(function (imgs) {
      for (var i = 0; i < 3; i++) {
        var item = cards[i];
        var x = startX + i * (cardW + gap);
        var posLabel = payload.positions && payload.positions[i] ? payload.positions[i].label : ('Lá ' + (i + 1));

        ctx.fillStyle = '#d4af6a';
        ctx.font = '600 18px monospace';
        ctx.fillText(posLabel.toUpperCase(), x + cardW / 2, cardY - 18);

        if (imgs[i]) {
          ctx.save();
          if (item.isReversed) {
            ctx.translate(x + cardW / 2, cardY + cardH / 2);
            ctx.rotate(Math.PI);
            ctx.drawImage(imgs[i], -cardW / 2, -cardH / 2, cardW, cardH);
          } else {
            ctx.drawImage(imgs[i], x, cardY, cardW, cardH);
          }
          ctx.restore();
          ctx.strokeStyle = 'rgba(212, 175, 106, 0.72)';
          ctx.lineWidth = 2.5;
          ctx.strokeRect(x, cardY, cardW, cardH);
        } else {
          drawCardPlaceholder(ctx, x, cardY, cardW, cardH, item.card.nameVi);
        }

        ctx.fillStyle = '#f4eee2';
        ctx.font = '700 26px Georgia, serif';
        ctx.fillText(item.card.nameVi, x + cardW / 2, cardY + cardH + 38);

        ctx.fillStyle = item.isReversed ? '#d68c7f' : '#a5aec2';
        ctx.font = '500 18px sans-serif';
        ctx.fillText(item.isReversed ? 'Lá Ngược' : 'Lá Xuôi', x + cardW / 2, cardY + cardH + 68);
      }

      var cursorY = 820;
      if (payload.clarifier && payload.clarifier.card) {
        ctx.fillStyle = '#edd6a4';
        ctx.font = '600 22px sans-serif';
        ctx.fillText(
          'Thông Điệp Bổ Sung (+1): ' + payload.clarifier.card.nameVi +
          (payload.clarifier.isReversed ? ' (Ngược)' : ' (Xuôi)'),
          w / 2,
          cursorY
        );
        cursorY += 42;
      }

      if (payload.shadowCard && payload.shadowCard.card) {
        ctx.fillStyle = '#a5aec2';
        ctx.font = '500 21px sans-serif';
        ctx.fillText(
          'Lá Đáy Bộ Bài (Nền ẩn): ' + payload.shadowCard.card.nameVi +
          (payload.shadowCard.isReversed ? ' (Ngược)' : ' (Xuôi)'),
          w / 2,
          cursorY
        );
        cursorY += 46;
      }

      if (payload.intention) {
        ctx.fillStyle = '#a5aec2';
        ctx.font = 'italic 23px Georgia, serif';
        var intLines = wrapLines(ctx, 'Ý niệm: "' + payload.intention + '"', w - 160).slice(0, 2);
        intLines.forEach(function (line) {
          ctx.fillText(line, w / 2, cursorY);
          cursorY += 34;
        });
        cursorY += 20;
      }

      ctx.strokeStyle = 'rgba(212, 175, 106, 0.32)';
      ctx.beginPath();
      ctx.moveTo(160, cursorY);
      ctx.lineTo(w - 160, cursorY);
      ctx.stroke();
      cursorY += 54;

      ctx.fillStyle = '#f4eee2';
      ctx.font = 'italic 30px Georgia, serif';
      var whisperLines = wrapLines(ctx, payload.closingWhisper || '', w - 180).slice(0, 4);
      whisperLines.forEach(function (line) {
        ctx.fillText(line, w / 2, cursorY);
        cursorY += 44;
      });

      if (payload.triadFlow) {
        cursorY += 24;
        ctx.fillStyle = '#ddd4c3';
        ctx.font = '400 22px sans-serif';
        var flowLines = wrapLines(ctx, payload.triadFlow, w - 170).slice(0, 7);
        flowLines.forEach(function (line) {
          if (cursorY < h - 108) {
            ctx.fillText(line, w / 2, cursorY);
            cursorY += 34;
          }
        });
      }

      ctx.fillStyle = '#7f89a0';
      ctx.font = '500 18px monospace';
      ctx.fillText('Astraea · Chỉ mang tính chiêm nghiệm nội tâm', w / 2, h - 56);

      return canvas;
    });
  }

  function triggerDownload(canvas, filename) {
    var dataUrl = canvas.toDataURL('image/png');
    var a = document.createElement('a');
    a.href = dataUrl;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  }

  function exportReadingPng(payload) {
    var filename = 'astraea-tarot-' + (payload.dateKey || 'reading') + '.png';
    return renderKeepsakeCanvas(payload, true)
      .then(function (canvas) {
        try {
          triggerDownload(canvas, filename);
          return { ok: true, mode: 'full' };
        } catch (err) {
          // file:// tainted canvas fallback
          return renderKeepsakeCanvas(payload, false).then(function (safeCanvas) {
            triggerDownload(safeCanvas, filename);
            return { ok: true, mode: 'fallback-text' };
          });
        }
      });
  }

  app.Keepsake = { exportReadingPng: exportReadingPng };
})(typeof window !== 'undefined' ? window : globalThis);
