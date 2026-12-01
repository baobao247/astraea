(function (root) {
  'use strict';
  var app = (root.TarotApp = root.TarotApp || {});

  function createCosmosCanvas(canvasEl) {
    if (!canvasEl || typeof canvasEl.getContext !== 'function') {
      return { setPaused: function () {}, isPaused: function () { return true; }, destroy: function () {} };
    }

    var ctx = canvasEl.getContext('2d');
    var stars = [];
    var rafId = null;
    var userPaused = false;
    var tabHidden = Boolean(document.hidden);
    var skippedByLayout = false;
    var reducedMotion = root.matchMedia && root.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var width = 0;
    var height = 0;
    var dpr = 1;
    var pointerX = 0;
    var pointerY = 0;

    function buildStars() {
      var count = Math.min(135, Math.max(55, Math.floor((width * height) / 14500)));
      stars = [];
      for (var i = 0; i < count; i++) {
        var warm = i % 5 === 0;
        stars.push({
          x: Math.random() * width,
          y: Math.random() * height,
          r: 0.55 + Math.random() * 1.35,
          depth: 0.25 + Math.random() * 0.75,
          phase: Math.random() * Math.PI * 2,
          speed: 0.004 + Math.random() * 0.008,
          color: warm ? '237, 214, 164' : '225, 232, 248',
          baseAlpha: 0.22 + Math.random() * 0.55
        });
      }
    }

    function resize() {
      dpr = Math.min(root.devicePixelRatio || 1, 2);
      width = root.innerWidth || 1280;
      height = root.innerHeight || 800;
      canvasEl.width = Math.floor(width * dpr);
      canvasEl.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildStars();
      drawFrame(0);
    }

    function drawFrame(time) {
      ctx.clearRect(0, 0, width, height);
      var ox = pointerX * 14;
      var oy = pointerY * 10;

      for (var i = 0; i < stars.length; i++) {
        var s = stars[i];
        var twinkle = (reducedMotion || userPaused)
          ? 0
          : Math.sin(time * 0.0012 * (s.speed * 180) + s.phase) * 0.22;
        var alpha = Math.max(0.08, Math.min(0.92, s.baseAlpha + twinkle));
        var sx = s.x + ox * s.depth;
        var sy = s.y + oy * s.depth;

        ctx.beginPath();
        ctx.arc(sx, sy, s.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(' + s.color + ',' + alpha.toFixed(3) + ')';
        ctx.fill();
      }

      // Faint constellation hairlines across first few stars
      ctx.strokeStyle = 'rgba(212, 175, 106, 0.055)';
      ctx.lineWidth = 0.75;
      for (var k = 0; k < Math.min(stars.length - 1, 14); k += 2) {
        var a = stars[k];
        var b = stars[k + 1];
        var dx = a.x - b.x;
        var dy = a.y - b.y;
        if (dx * dx + dy * dy < 32000) {
          ctx.beginPath();
          ctx.moveTo(a.x + ox * a.depth, a.y + oy * a.depth);
          ctx.lineTo(b.x + ox * b.depth, b.y + oy * b.depth);
          ctx.stroke();
        }
      }
    }

    function shouldAnimate() {
      return !userPaused && !tabHidden && !skippedByLayout && !reducedMotion;
    }

    function tick(time) {
      if (!shouldAnimate()) {
        rafId = null;
        return;
      }
      drawFrame(time);
      rafId = root.requestAnimationFrame(tick);
    }

    function syncLoop() {
      if (shouldAnimate()) {
        if (!rafId) rafId = root.requestAnimationFrame(tick);
      } else {
        if (rafId) {
          root.cancelAnimationFrame(rafId);
          rafId = null;
        }
        drawFrame(0);
      }
    }

    function onPointerMove(e) {
      if (!shouldAnimate() || width <= 0 || height <= 0) return;
      pointerX = (e.clientX / width - 0.5) * 2;
      pointerY = (e.clientY / height - 0.5) * 2;
    }

    function onVisibilityChange() {
      tabHidden = Boolean(document.hidden);
      syncLoop();
    }

    function onContentVisChange(e) {
      skippedByLayout = Boolean(e.skipped);
      syncLoop();
    }

    root.addEventListener('resize', resize, { passive: true });
    root.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('visibilitychange', onVisibilityChange);
    canvasEl.addEventListener('contentvisibilityautostatechange', onContentVisChange);

    if (root.matchMedia) {
      var mq = root.matchMedia('(prefers-reduced-motion: reduce)');
      if (typeof mq.addEventListener === 'function') {
        mq.addEventListener('change', function (ev) {
          reducedMotion = ev.matches;
          syncLoop();
        });
      }
    }

    resize();
    syncLoop();

    return {
      setPaused: function (paused) {
        userPaused = Boolean(paused);
        syncLoop();
      },
      isPaused: function () {
        return userPaused;
      },
      destroy: function () {
        if (rafId) root.cancelAnimationFrame(rafId);
        root.removeEventListener('resize', resize);
        root.removeEventListener('pointermove', onPointerMove);
        document.removeEventListener('visibilitychange', onVisibilityChange);
        canvasEl.removeEventListener('contentvisibilityautostatechange', onContentVisChange);
      }
    };
  }

  app.CosmosCanvas = { create: createCosmosCanvas };
})(typeof window !== 'undefined' ? window : globalThis);
