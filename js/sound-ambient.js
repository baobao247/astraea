(function (root) {
  'use strict';
  var app = (root.TarotApp = root.TarotApp || {});

  var ELEMENT_FREQS = {
    fire: [293.66, 440.0],
    water: [261.63, 392.0],
    air: [329.63, 493.88],
    earth: [220.0, 329.63]
  };

  function createSoundEngine() {
    var ctx = null;
    var enabled = false;
    var droneNode = null;
    var droneGain = null;

    function ensureContext() {
      if (!enabled) return null;
      var AudioCtx = root.AudioContext || root.webkitAudioContext;
      if (!AudioCtx) return null;
      if (!ctx) ctx = new AudioCtx();
      if (ctx.state === 'suspended') {
        ctx.resume().catch(function () {});
      }
      return ctx;
    }

    function startDrone() {
      var audio = ensureContext();
      if (!audio || droneNode) return;
      var osc = audio.createOscillator();
      var filter = audio.createBiquadFilter();
      var gain = audio.createGain();

      osc.type = 'sine';
      osc.frequency.value = 110;
      filter.type = 'lowpass';
      filter.frequency.value = 240;
      gain.gain.setValueAtTime(0.0001, audio.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.025, audio.currentTime + 1.4);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(audio.destination);
      osc.start();

      droneNode = osc;
      droneGain = gain;
    }

    function stopDrone() {
      if (droneNode && ctx) {
        try {
          var now = ctx.currentTime;
          droneGain.gain.cancelScheduledValues(now);
          droneGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.35);
          droneNode.stop(now + 0.4);
        } catch (_) {}
      }
      droneNode = null;
      droneGain = null;
    }

    function setEnabled(next) {
      enabled = Boolean(next);
      if (enabled) {
        startDrone();
      } else {
        stopDrone();
      }
      return enabled;
    }

    function playShuffleWhisper() {
      var audio = ensureContext();
      if (!audio) return;
      var len = Math.floor(audio.sampleRate * 0.24);
      var buffer = audio.createBuffer(1, len, audio.sampleRate);
      var data = buffer.getChannelData(0);
      for (var i = 0; i < len; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.sin((i / len) * Math.PI);
      }
      var src = audio.createBufferSource();
      src.buffer = buffer;

      var filter = audio.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.value = 920;
      filter.Q.value = 1.4;

      var gain = audio.createGain();
      gain.gain.value = 0.08;

      src.connect(filter);
      filter.connect(gain);
      gain.connect(audio.destination);
      src.start();
    }

    function playPickChime() {
      var audio = ensureContext();
      if (!audio) return;
      var now = audio.currentTime;
      var osc = audio.createOscillator();
      var gain = audio.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(523.25, now);
      osc.frequency.exponentialRampToValueAtTime(659.25, now + 0.14);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.exponentialRampToValueAtTime(0.05, now + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.38);

      osc.connect(gain);
      gain.connect(audio.destination);
      osc.start(now);
      osc.stop(now + 0.4);
    }

    function playFlipBowl(element) {
      var audio = ensureContext();
      if (!audio) return;
      var freqs = ELEMENT_FREQS[element] || ELEMENT_FREQS.air;
      var now = audio.currentTime;

      freqs.forEach(function (hz, idx) {
        var osc = audio.createOscillator();
        var gain = audio.createGain();
        osc.type = idx === 0 ? 'sine' : 'triangle';
        osc.frequency.setValueAtTime(hz, now);

        gain.gain.setValueAtTime(0.0008, now);
        gain.gain.exponentialRampToValueAtTime(idx === 0 ? 0.055 : 0.025, now + 0.06);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.25);

        osc.connect(gain);
        gain.connect(audio.destination);
        osc.start(now);
        osc.stop(now + 1.3);
      });
    }

    return {
      isEnabled: function () { return enabled; },
      setEnabled: setEnabled,
      playShuffleWhisper: playShuffleWhisper,
      playPickChime: playPickChime,
      playFlipBowl: playFlipBowl
    };
  }

  app.Sound = createSoundEngine();
})(typeof window !== 'undefined' ? window : globalThis);
