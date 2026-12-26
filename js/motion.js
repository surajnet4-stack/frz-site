/* =========================================================
   Frz site — motion system
   Hero canvas (night dust + lamp sparks), cursor glow, reveal,
   counters, tilt, divider dots, header state, sound toggle,
   and SFX wiring (hover tick / click pop / whoosh / chime).
   Also re-scans new cards after a filter or language change.
   ========================================================= */
(function () {
  "use strict";

  var doc = document, root = doc.documentElement;
  var S = window.FrzSound;
  var I = window.FrzI18n;
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fine = window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  function $(sel, ctx) { return (ctx || doc).querySelector(sel); }
  function $$(sel, ctx) { return Array.prototype.slice.call((ctx || doc).querySelectorAll(sel)); }
  function clamp(v, a, b) { return v < a ? a : (v > b ? b : v); }
  function debounce(fn, ms) {
    var t;
    return function () {
      clearTimeout(t);
      t = setTimeout(fn, ms);
    };
  }
  function tr(key, fallback) { return I ? I.t(key, null, fallback) : fallback; }

  /* ---------- 1. Sound: unlock only after the first gesture ---------- */
  function firstGesture() { if (S) S.unlock(); }
  ["pointerdown", "touchstart", "keydown"].forEach(function (type) {
    window.addEventListener(type, firstGesture, { capture: true, passive: true, once: true });
  });

  function syncSoundUI() {
    var on = !!(S && S.enabled);
    $$("[data-sound-toggle]").forEach(function (btn) {
      btn.classList.toggle("is-on", on);
      btn.setAttribute("aria-pressed", on ? "true" : "false");
      btn.setAttribute("aria-label", on ? tr("sound.onAria", "Sound is on. Turn sound off.") : tr("sound.offAria", "Sound is off. Turn sound on."));
      var lab = $(".sound-toggle__label", btn);
      if (lab) {
        if (I) {
          lab.setAttribute("data-i18n", on ? "sound.on" : "sound.off");
          lab.textContent = tr(on ? "sound.on" : "sound.off", on ? "Sound on" : "Sound off");
        } else {
          lab.textContent = on ? "Sound on" : "Sound off";
        }
      }
    });
  }
  if (S) S.onChange(syncSoundUI);
  syncSoundUI();
  doc.addEventListener("frz:lang", syncSoundUI);

  doc.addEventListener("click", function (e) {
    var btn = e.target && e.target.closest ? e.target.closest("[data-sound-toggle]") : null;
    if (!btn || !S) return;
    S.unlock();
    S.toggle();
    syncSoundUI();
  });

  /* SFX delegation: [data-sfx] wins, else buttons / links get a pop */
  doc.addEventListener("click", function (e) {
    if (!S || !e.target || !e.target.closest) return;
    var el = e.target.closest("[data-sfx], a, button");
    if (!el) return;
    if (el.hasAttribute("data-sound-toggle") || el.closest("[data-sound-toggle]")) return;
    S.play(el.getAttribute("data-sfx") || "pop");
  });

  /* Hover tick: delegated, one per newly entered element, mouse only.
     sound.js already throttles bursts and never repeats the same sound. */
  var lastHover = null;
  if (fine && !reduce) {
    doc.addEventListener("pointerover", function (e) {
      if (e.pointerType !== "mouse" || !S || !S.enabled || !S.isReady()) return;
      var el = e.target && e.target.closest ? e.target.closest("a, button, [data-tilt]") : null;
      if (!el || el === lastHover) return;
      if (e.relatedTarget && el.contains(e.relatedTarget)) return;
      lastHover = el;
      S.play("tick");
    });
    doc.addEventListener("pointerout", function (e) {
      var el = e.target && e.target.closest ? e.target.closest("a, button, [data-tilt]") : null;
      if (el && el === lastHover) lastHover = null;
    });
  }

  /* ---------- 2. Header state + divider dots ---------- */
  var header = $("#site-header");
  var ticking = false;

  function onScrollFrame() {
    ticking = false;
    if (header) header.classList.toggle("is-scrolled", (window.scrollY || 0) > 20);
    var vh = window.innerHeight || root.clientHeight;
    var dividers = $$("[data-divider]");
    for (var i = 0; i < dividers.length; i++) {
      var r = dividers[i].getBoundingClientRect();
      var p = clamp((vh - r.top) / (vh + r.height), 0, 1);
      dividers[i].style.setProperty("--p", p.toFixed(3));
    }
  }
  function requestScroll() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(onScrollFrame);
  }
  window.addEventListener("scroll", requestScroll, { passive: true });
  window.addEventListener("resize", requestScroll);
  onScrollFrame();

  /* ---------- 3. Scroll reveal ---------- */
  var revealIO = null;
  if ("IntersectionObserver" in window && !reduce) {
    revealIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          revealIO.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -7% 0px" });
  }
  function scanReveal(scope) {
    $$("[data-reveal]", scope).forEach(function (el) {
      if (el.classList.contains("is-in")) return;
      if (!revealIO) { el.classList.add("is-in"); return; }
      if (el._revealSeen) return;
      el._revealSeen = true;
      revealIO.observe(el);
    });
  }
  scanReveal(doc);

  /* ---------- 4. Animated counters ---------- */
  function animateCount(el) {
    var target = parseFloat(el.getAttribute("data-count"));
    if (isNaN(target)) return;
    var dur = parseFloat(el.getAttribute("data-dur") || "1400");
    var pad = parseInt(el.getAttribute("data-pad") || "0", 10);
    var prefix = el.getAttribute("data-prefix") || "";
    var suffix = el.getAttribute("data-suffix") || "";
    function fmt(n) {
      var s = String(Math.round(n));
      while (pad && s.length < pad) s = "0" + s;
      return prefix + s + suffix;
    }
    if (reduce) { el.textContent = fmt(target); return; }
    var t0 = null;
    function frame(now) {
      if (t0 === null) t0 = now;
      var p = clamp((now - t0) / dur, 0, 1);
      var e = 1 - Math.pow(1 - p, 3);
      el.textContent = fmt(target * e);
      if (p < 1) window.requestAnimationFrame(frame);
    }
    window.requestAnimationFrame(frame);
  }
  var counters = $$("[data-count]");
  if (counters.length) {
    if (!("IntersectionObserver" in window) || reduce) {
      counters.forEach(animateCount);
    } else {
      var countIO = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            animateCount(entry.target);
            countIO.unobserve(entry.target);
          }
        });
      }, { threshold: 0.45 });
      counters.forEach(function (el) { countIO.observe(el); });
    }
  }

  /* ---------- 5. Hover tilt on cards (desktop only) ---------- */
  var tiltBound = typeof WeakSet === "function" ? new WeakSet() : null;
  function bindTilt(scope) {
    if (!fine || reduce) return;
    $$("[data-tilt]", scope).forEach(function (el) {
      if (tiltBound) { if (tiltBound.has(el)) return; tiltBound.add(el); }
      else if (el._tiltDone) return; else el._tiltDone = true;
      var raf = 0, rx = 0, ry = 0, mx = 50, my = 50;
      function apply() {
        raf = 0;
        el.style.setProperty("--rx", rx.toFixed(2) + "deg");
        el.style.setProperty("--ry", ry.toFixed(2) + "deg");
        el.style.setProperty("--mx", mx.toFixed(1) + "%");
        el.style.setProperty("--my", my.toFixed(1) + "%");
      }
      function queue() { if (!raf) raf = window.requestAnimationFrame(apply); }
      el.addEventListener("pointermove", function (e) {
        if (e.pointerType !== "mouse") return;
        var r = el.getBoundingClientRect();
        if (!r.width || !r.height) return;
        var px = clamp((e.clientX - r.left) / r.width, 0, 1);
        var py = clamp((e.clientY - r.top) / r.height, 0, 1);
        ry = (px - 0.5) * 10;
        rx = (0.5 - py) * 8;
        mx = px * 100; my = py * 100;
        queue();
      });
      el.addEventListener("pointerenter", function (e) {
        if (e.pointerType === "mouse") el.classList.add("is-tilting");
      });
      el.addEventListener("pointerleave", function () {
        rx = 0; ry = 0; mx = 50; my = 50;
        el.classList.remove("is-tilting");
        queue();
      });
    });
  }
  bindTilt(doc);

  /* re-scan freshly rendered cards (after a filter or language change) */
  function scan(scope) {
    scanReveal(scope || doc);
    bindTilt(scope || doc);
    requestScroll();
  }

  /* ---------- 6. Cursor glow (desktop, fine pointer only) ---------- */
  if (fine && !reduce) {
    var glow = doc.createElement("div");
    glow.className = "cursor-glow";
    glow.setAttribute("aria-hidden", "true");
    doc.body.appendChild(glow);

    var tx = window.innerWidth / 2, ty = window.innerHeight / 2;
    var gx = tx, gy = ty, glowOn = false, glowRaf = 0;
    function glowLoop() {
      gx += (tx - gx) * 0.16;
      gy += (ty - gy) * 0.16;
      glow.style.transform = "translate3d(" + gx.toFixed(1) + "px," + gy.toFixed(1) + "px,0)";
      if (Math.abs(tx - gx) > 0.3 || Math.abs(ty - gy) > 0.3) {
        glowRaf = window.requestAnimationFrame(glowLoop);
      } else {
        glowRaf = 0;
      }
    }
    window.addEventListener("pointermove", function (e) {
      if (e.pointerType !== "mouse") return;
      tx = e.clientX; ty = e.clientY;
      if (!glowOn) { glowOn = true; gx = tx; gy = ty; glow.classList.add("is-on"); }
      if (!glowRaf) glowRaf = window.requestAnimationFrame(glowLoop);
    }, { passive: true });
    doc.addEventListener("pointerover", function (e) {
      if (e.pointerType !== "mouse") return;
      var hot = e.target && e.target.closest ? e.target.closest("a, button, [data-tilt]") : null;
      glow.classList.toggle("is-hot", !!hot);
    });
    doc.addEventListener("mouseleave", function () { glow.classList.remove("is-on"); glowOn = false; });
    doc.addEventListener("mouseenter", function () { glow.classList.add("is-on"); });
  }

  /* ---------- 7. Hero canvas: lamp dust + drifting sparks ---------- */
  var canvasApi = null;
  function initHeroCanvas() {
    var canvas = $("#hero-canvas");
    if (!canvas) return;
    var ctx = canvas.getContext && canvas.getContext("2d");
    if (!ctx) return;
    var hero = canvas.parentElement;
    var w = 0, h = 0, dpr = 1, pts = [], visible = true, raf = 0, seededW = 0;
    var mouseX = 0.5, mouseY = 0.5, parX = 0, parY = 0;
    var ACID = "214,255,63", PAPER = "242,237,223";

    function readRGB(varName, fallback) {
      var probe = doc.createElement("span");
      probe.style.cssText = "position:absolute;left:-9999px;top:0;visibility:hidden;color:var(" + varName + ")";
      doc.body.appendChild(probe);
      var c = "";
      try { c = window.getComputedStyle(probe).color || ""; } catch (e) {}
      doc.body.removeChild(probe);
      var m = c.match(/(\d+)[,\s]+(\d+)[,\s]+(\d+)/);
      return m ? m[1] + "," + m[2] + "," + m[3] : fallback;
    }
    function readPalette() {
      ACID = readRGB("--acid", "214,255,63");
      PAPER = readRGB("--paper", "242,237,223");
    }
    readPalette();

    function seed() {
      var count = reduce ? 22 : Math.round(clamp(w / 20, 22, 72));
      pts = [];
      for (var i = 0; i < count; i++) {
        pts.push({
          x: Math.random() * w,
          y: Math.random() * h,
          r: Math.random() * 1.7 + 0.5,
          vx: (Math.random() - 0.5) * 0.24,
          vy: -(Math.random() * 0.26 + 0.05),
          a: Math.random() * 0.45 + 0.14,
          acid: Math.random() < 0.34,
          ph: Math.random() * Math.PI * 2,
          sp: Math.random() * 0.9 + 0.4
        });
      }
    }

    function resize() {
      var r = hero.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = Math.max(1, canvas.clientWidth || r.width);
      h = Math.max(1, canvas.clientHeight || r.height);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seed();
      seededW = w;
    }

    function draw(step) {
      ctx.clearRect(0, 0, w, h);
      parX += ((mouseX - 0.5) * 16 - parX) * 0.06;
      parY += ((mouseY - 0.5) * 10 - parY) * 0.06;

      var i, p;
      /* lamp-lit wires: faint links between near sparks */
      ctx.lineWidth = 1;
      for (i = 0; i < pts.length; i += 2) {
        p = pts[i];
        var ax = p.x + parX * 0.45, ay = p.y + parY * 0.45;
        var lim = Math.min(i + 10, pts.length);
        for (var j = i + 2; j < lim; j += 2) {
          var q = pts[j];
          var bx = q.x + parX * 0.45, by = q.y + parY * 0.45;
          var dx = ax - bx, dy = ay - by, d2 = dx * dx + dy * dy;
          if (d2 < 12100) {
            ctx.strokeStyle = "rgba(" + ACID + "," + ((1 - Math.sqrt(d2) / 110) * 0.15).toFixed(3) + ")";
            ctx.beginPath();
            ctx.moveTo(ax, ay);
            ctx.lineTo(bx, by);
            ctx.stroke();
          }
        }
      }

      /* dust + sparks */
      for (i = 0; i < pts.length; i++) {
        p = pts[i];
        if (step) {
          p.x += p.vx;
          p.y += p.vy;
          p.ph += 0.02 * p.sp;
          if (p.y < -12) { p.y = h + 12; p.x = Math.random() * w; }
          if (p.x < -12) p.x = w + 12;
          else if (p.x > w + 12) p.x = -12;
        }
        var x = p.x + parX * (0.3 + p.r * 0.35);
        var y = p.y + parY * (0.3 + p.r * 0.35);
        var tw = 0.6 + 0.4 * Math.sin(p.ph);
        ctx.beginPath();
        ctx.fillStyle = "rgba(" + (p.acid ? ACID : PAPER) + "," + (p.a * tw).toFixed(3) + ")";
        ctx.arc(x, y, p.r, 0, 6.2832);
        ctx.fill();
      }
    }

    function loop() {
      raf = 0;
      if (!visible || doc.hidden) return;
      draw(true);
      raf = window.requestAnimationFrame(loop);
    }
    function start() { if (!raf && visible && !doc.hidden) raf = window.requestAnimationFrame(loop); }

    resize();
    window.addEventListener("resize", debounce(function () { resize(); if (reduce) draw(false); }, 160));

    canvasApi = {
      repaint: function () {
        readPalette();
        if (reduce || !raf) draw(false);
      }
    };

    if (reduce) {
      draw(false);
      return;
    }

    hero.addEventListener("pointermove", function (e) {
      if (e.pointerType !== "mouse") return;
      var r = hero.getBoundingClientRect();
      mouseX = clamp((e.clientX - r.left) / Math.max(1, r.width), 0, 1);
      mouseY = clamp((e.clientY - r.top) / Math.max(1, r.height), 0, 1);
    }, { passive: true });

    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (entries) {
        visible = entries[0].isIntersecting;
        if (visible) start();
      }, { threshold: 0 }).observe(hero);
    }
    doc.addEventListener("visibilitychange", function () { if (!doc.hidden) start(); });
    if (seededW) start();
  }
  initHeroCanvas();

  var themeTimer = 0;
  doc.addEventListener("frz:theme", function () {
    clearTimeout(themeTimer);
    themeTimer = setTimeout(function () { if (canvasApi) canvasApi.repaint(); }, 420);
  });

  /* ---------- 8. Footer year ---------- */
  $$("[data-year]").forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });

  window.FrzMotion = { scan: scan, bindTilt: bindTilt };
})();
