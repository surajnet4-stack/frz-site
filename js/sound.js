/* =========================================================
   Frz site — FrzSound
   Tiny WebAudio SFX engine. No files, no libraries.
   Sounds: tick (hover), pop (click), whoosh (card / link open),
   chime (email copied).
   Rules:
   - No audio starts before the first user gesture (unlock()).
   - All sounds stay soft (low gain, short envelopes).
   - The same sound never plays more than two times in a row:
     2nd time = pitched variation, 3rd+ = swaps with a neighbour
     sound, then alternates. No two beats are ever identical.
   ========================================================= */
(function () {
  "use strict";

  var KEY = "frz-sound";
  var ctx = null, master = null, noise = null;
  var state = { enabled: readPref(), last: "", run: 0, at: 0 };
  var listeners = [];
  var ALT = { tick: "pop", pop: "tick", whoosh: "chime", chime: "whoosh" };

  function readPref() {
    try { return localStorage.getItem(KEY) !== "off"; } catch (e) { return true; }
  }
  function savePref(on) {
    try { localStorage.setItem(KEY, on ? "on" : "off"); } catch (e) {}
  }

  function unlock() {
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    if (!ctx) {
      try { ctx = new AC(); } catch (e) { ctx = null; return null; }
      master = ctx.createGain();
      master.gain.value = 0.7;
      master.connect(ctx.destination);
    }
    if (ctx.state === "suspended" && ctx.resume) {
      try { ctx.resume(); } catch (e) {}
    }
    return ctx;
  }

  function noiseBuffer() {
    if (noise) return noise;
    var len = Math.floor(ctx.sampleRate * 0.6);
    noise = ctx.createBuffer(1, len, ctx.sampleRate);
    var ch = noise.getChannelData(0);
    for (var i = 0; i < len; i++) ch[i] = Math.random() * 2 - 1;
    return noise;
  }

  function env(g, t, peak, attack, decay) {
    g.gain.cancelScheduledValues(t);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(peak, t + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t + attack + decay);
  }

  var VOICES = {
    /* hover: soft wooden tick */
    tick: function (t, alt) {
      var o = ctx.createOscillator(), g = ctx.createGain();
      o.type = "triangle";
      o.frequency.setValueAtTime(alt ? 1180 : 1650, t);
      o.frequency.exponentialRampToValueAtTime(alt ? 960 : 1360, t + 0.05);
      env(g, t, 0.085, 0.004, 0.05);
      o.connect(g).connect(master);
      o.start(t); o.stop(t + 0.09);
    },
    /* click: small water-drop pop */
    pop: function (t, alt) {
      var o = ctx.createOscillator(), g = ctx.createGain();
      o.type = "sine";
      var f = alt ? 640 : 540;
      o.frequency.setValueAtTime(f, t);
      o.frequency.exponentialRampToValueAtTime(f * 0.36, t + 0.09);
      env(g, t, 0.2, 0.006, 0.12);
      o.connect(g).connect(master);
      o.start(t); o.stop(t + 0.17);
    },
    /* card / link open: short airy whoosh */
    whoosh: function (t, alt) {
      var s = ctx.createBufferSource();
      s.buffer = noiseBuffer();
      var bp = ctx.createBiquadFilter();
      bp.type = "bandpass";
      bp.Q.value = 1.1;
      var f0 = alt ? 520 : 360, f1 = alt ? 1250 : 1800;
      bp.frequency.setValueAtTime(f0, t);
      bp.frequency.exponentialRampToValueAtTime(f1, t + 0.16);
      bp.frequency.exponentialRampToValueAtTime(f0 * 1.3, t + 0.4);
      var g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.15, t + 0.11);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.42);
      s.connect(bp).connect(g).connect(master);
      s.start(t); s.stop(t + 0.46);
    },
    /* contact copy: soft bell chime */
    chime: function (t, alt) {
      var base = alt ? 783.99 : 880; /* G5 / A5 */
      var parts = [[1, 0.1, 0.9], [1.5, 0.065, 0.75], [2.01, 0.04, 0.55], [2.99, 0.018, 0.38]];
      for (var i = 0; i < parts.length; i++) {
        var o = ctx.createOscillator(), g = ctx.createGain();
        o.type = "sine";
        var start = t + i * 0.045;
        o.frequency.setValueAtTime(base * parts[i][0], start);
        env(g, start, parts[i][1], 0.012, parts[i][2]);
        o.connect(g).connect(master);
        o.start(start); o.stop(start + parts[i][2] + 0.12);
      }
    }
  };

  function play(name) {
    if (!state.enabled || !ctx) return;
    var voice = VOICES[name];
    if (!voice) return;

    var now = (window.performance && performance.now) ? performance.now() : Date.now();
    if (now - state.at < 55) return; /* throttle bursts */
    state.at = now;

    if (ctx.state === "suspended" && ctx.resume) {
      try { ctx.resume(); } catch (e) {}
    }

    /* anti-repeat rule */
    if (name === state.last) {
      state.run += 1;
    } else {
      state.last = name;
      state.run = 1;
    }
    var toPlay = name, alt = false, k = Math.floor(state.run / 2);
    if (state.run === 1) {
      toPlay = name; alt = false;
    } else if (state.run === 2) {
      toPlay = name; alt = true;
    } else if (state.run % 2 === 1) {
      toPlay = ALT[name] || name;
      alt = (k % 2) === 1;
    } else {
      toPlay = name;
      alt = (k % 2) === 1;
    }

    try { VOICES[toPlay](ctx.currentTime + 0.012, alt); } catch (e) {}
  }

  function emit() {
    for (var i = 0; i < listeners.length; i++) {
      try { listeners[i](state.enabled); } catch (e) {}
    }
  }

  window.FrzSound = {
    play: play,
    unlock: unlock,
    toggle: function () {
      state.enabled = !state.enabled;
      savePref(state.enabled);
      state.last = ""; state.run = 0;
      if (state.enabled) {
        unlock();
        play("pop");
      }
      emit();
      return state.enabled;
    },
    onChange: function (cb) { if (typeof cb === "function") listeners.push(cb); },
    isReady: function () { return !!ctx; },
    get enabled() { return state.enabled; }
  };
})();
