/* =========================================================
   Frz site — projects, filters, detail view and "Next up"
   Reads window.FRZ_DATA (js/data.js). Every card is built here,
   so changing a status or adding a project in data.js is enough.
   ========================================================= */
(function () {
  "use strict";

  var D = window.FRZ_DATA || { contact: {}, projects: [], future: [] };
  var I = window.FrzI18n;
  var STATUSES = ["all", "finished", "ongoing", "paused", "pending"];

  function t(key, vars, fallback) {
    if (I) return I.t(key, vars, fallback);
    return fallback !== undefined ? fallback : key;
  }
  function esc(s) {
    return String(s === undefined || s === null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function pad(n) { return (n < 10 ? "0" : "") + n; }

  var arrowExt = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8"/></svg>';
  var arrowNext = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  var mailIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 6h16v12H4zM4 7l8 6 8-6"/></svg>';

  /* ---------- drawn art tiles (no image files needed) ---------- */
  function waveBars() {
    var out = "";
    for (var i = 0; i < 28; i++) {
      var h = 0.22 + 0.78 * Math.abs(Math.sin(i * 0.55) * Math.cos(i * 0.21 + 0.6));
      out += '<i style="--h:' + h.toFixed(3) + ';animation-delay:' + (-(i % 7) * 0.11).toFixed(2) + 's"></i>';
    }
    return out;
  }
  var QR = '<svg viewBox="0 0 21 21" shape-rendering="crispEdges" aria-hidden="true"><rect width="21" height="21" fill="#ece5d2"/><path fill="#0b0c0a" d="M0 0h7v7H0zM14 0h7v7h-7zM0 14h7v7H0z"/><path fill="#ece5d2" d="M1 1h5v5H1zM15 1h5v5h-5zM1 15h5v5H1z"/><path fill="#0b0c0a" d="M2 2h3v3H2zM16 2h3v3h-3zM2 16h3v3H2zM8 1h2v2H8zM11 2h2v3h-2zM8 4h1v2H8zM10 6h2v1h-2zM8 8h3v2H8zM12 8h1v3h-1zM15 9h2v1h-2zM18 8h2v2h-2zM1 8h2v2H1zM4 9h2v1H4zM1 11h2v2H1zM4 11h2v3H4zM8 11h2v2H8zM11 12h3v2h-3zM16 11h2v3h-2zM19 12h2v2h-2zM8 14h1v3H8zM10 15h2v2h-2zM13 15h1v3h-1zM15 16h2v2h-2zM18 15h2v3h-2zM9 18h2v2H9zM12 19h2v2h-2zM15 19h1v2h-1zM17 18h1v2h-1zM19 19h2v2h-2z"/></svg>';

  var ART = {
    azurewaves: function () {
      return '<div class="mock mock--azure">'
        + '<span class="mock__tag mono">AZUREWAVES</span>'
        + '<div class="mock-player">'
        + '<div class="mock-player__disc"><i></i></div>'
        + '<div class="mock-player__meta"><b>AzureWaves</b><span class="mono">Music app</span></div>'
        + '<div class="mock-player__wave">' + waveBars() + '</div>'
        + '<div class="mock-player__bar"><i></i></div>'
        + '<div class="mock-player__time mono"><span>0:12</span><span>3:45</span></div>'
        + '</div>'
        + '<div class="mock-mods"><span class="pill pill--acid">' + esc(t("status.ongoing")) + '</span><span class="pill">' + esc(t("card.personal")) + '</span></div>'
        + '</div>';
    },
    azure: function () {
      return '<div class="mock mock--client">'
        + '<span class="mock__tag mono">AZURE · WINDOWS 11</span>'
        + '<div class="mock-client">'
        + '<div class="mock-client__bar"><i></i><i></i><i></i><span class="mono">Azure</span></div>'
        + '<div class="mock-client__body">'
        + '<div class="mock-client__rail"><i></i><i class="on"></i><i></i><i></i></div>'
        + '<div class="mock-client__ch"><b class="mono">SERVERS</b><span class="on"></span><span></span><span></span><span></span><span></span></div>'
        + '<div class="mock-client__chat">'
        + '<div class="mc-msg"><i></i><div><b></b><span></span></div></div>'
        + '<div class="mc-msg mc-msg--me"><div><b></b><span></span></div></div>'
        + '<div class="mc-msg"><i></i><div><b></b><span></span></div></div>'
        + '<span class="mc-game">▶ PLAYING</span>'
        + '</div></div></div></div>';
    },
    billbook: function () {
      return '<div class="mock mock--bill">'
        + '<span class="mock__tag mono">BILLBOOK</span>'
        + '<div class="mock-receipt">'
        + '<div class="mock-receipt__head"><b>MY SHOP</b><span class="mono">BILL #0142</span></div>'
        + '<div class="mock-receipt__row"><span>Tea 250g</span><span>Rs 120</span></div>'
        + '<div class="mock-receipt__row"><span>Soap × 2</span><span>Rs 80</span></div>'
        + '<div class="mock-receipt__row"><span>Oil 1L</span><span>Rs 145</span></div>'
        + '<div class="mock-receipt__total"><span>TOTAL</span><span>Rs 345</span></div>'
        + '<div class="mock-receipt__pay"><span class="mock-qr">' + QR + '</span><span class="mono mock-receipt__pay-txt">SCAN TO PAY<br>UPI QR</span></div>'
        + '</div>'
        + '<span class="mock-stamp mono">OFFLINE ✓</span>'
        + '<div class="mock-chat"><i></i><span>WhatsApp</span></div>'
        + '</div>';
    },
    azureboost: function () {
      return '<div class="mock mock--boost">'
        + '<span class="mock__tag mono">AZURE BOOST</span>'
        + '<div class="mock-boost">'
        + '<div class="mock-browser__bar"><i></i><i></i><i></i><span class="mono">Azure Boost</span></div>'
        + '<div class="mb-ram"><span class="mono">RAM</span><b class="mono">FREE</b><small class="mono">one safe click</small></div>'
        + '<div class="mb-gauges">'
        + '<div><span class="mono">CPU</span><i style="--v:62%"></i></div>'
        + '<div><span class="mono">GPU</span><i style="--v:44%"></i></div>'
        + '<div><span class="mono">TEMP</span><i style="--v:71%"></i></div>'
        + '<div><span class="mono">FPS</span><i style="--v:86%"></i></div>'
        + '</div>'
        + '<span class="mb-btn">Clean RAM</span>'
        + '</div></div>';
    },
    uhdboost: function () {
      var bars = "", vals = [0.34, 0.4, 0.36, 0.46, 0.52, 0.48, 0.58, 0.64, 0.6, 0.72, 0.8, 0.86];
      for (var i = 0; i < vals.length; i++) bars += '<i style="--v:' + vals[i] + ';--i:' + i + '"></i>';
      return '<div class="mock mock--uhd">'
        + '<span class="mock__tag mono">UHD-BOOST</span>'
        + '<div class="mock-uhd">'
        + '<div class="mu-top"><span class="mono">FPS</span><b class="mono">60</b><span class="mu-chip mono">UHD 620 · 8 GB</span></div>'
        + '<div class="mu-bars">' + bars + '</div>'
        + '<div class="mu-foot mono">RENDER SCALE 0.65 · CULLING ON</div>'
        + '</div></div>';
    },
    frzsite: function () {
      return '<div class="mock mock--site">'
        + '<span class="mock__tag mono">FRZ-SITE</span>'
        + '<div class="mock-browser mock-browser--site">'
        + '<div class="mock-browser__bar"><i></i><i></i><i></i><span class="mono">frz-site</span></div>'
        + '<div class="ms-body">'
        + '<span class="ms-word"><span>F</span><span>R</span><span>Z</span></span>'
        + '<span class="ms-line"></span><span class="ms-line ms-line--short"></span>'
        + '<div class="ms-dots"><i class="on"></i><i></i><i></i><i></i><i></i></div>'
        + '</div></div></div>';
    },
    true60: function () {
      return '<div class="mock mock--true">'
        + '<span class="mock__tag mono">TRUE STORIES · 60 SEC</span>'
        + '<span class="mock-big mono">TRUE<br>IN 60</span>'
        + '<div class="mock-phone">'
        + '<div class="mock-phone__scene"><i class="t60-sun"></i><i class="t60-hill t60-hill--a"></i><i class="t60-hill t60-hill--b"></i><i class="t60-figure"></i><i class="t60-spark t60-spark--a"></i><i class="t60-spark t60-spark--b"></i></div>'
        + '<span class="mock-phone__cc mono">CC</span>'
        + '<div class="mock-phone__cap">A true story in 60 seconds</div>'
        + '<div class="mock-phone__bar"><i></i></div>'
        + '</div>'
        + '<span class="mock-yt mono">▶ SHORTS</span>'
        + '</div>';
    },
    ironyard: function () {
      return '<div class="mock mock--gym">'
        + '<span class="mock__tag mono">IRON YARD · SAMPLE</span>'
        + '<div class="mock-browser">'
        + '<div class="mock-browser__bar"><i></i><i></i><i></i><span class="mono">gym-sample</span></div>'
        + '<div class="mock-gym__nav"><b class="mono">IRON YARD</b><span class="mock-gym__links"><i></i><i></i><i></i></span></div>'
        + '<div class="mock-gym__hero"><span class="mock-gym__kicker mono">PLANS · CLASSES · RESULTS</span><span class="mock-gym__h">LIFT.<br>SWEAT.<br><em>REPEAT.</em></span><span class="mock-gym__btn"></span></div>'
        + '<div class="mock-gym__plans">'
        + '<div class="mock-plan"><b class="mono">BASIC</b><i></i><i></i><i></i></div>'
        + '<div class="mock-plan mock-plan--hot"><b class="mono">PRO</b><i></i><i></i><i></i></div>'
        + '<div class="mock-plan"><b class="mono">YEARLY</b><i></i><i></i><i></i></div>'
        + '</div>'
        + '<div class="mock-gym__wa"><i></i>WhatsApp us</div>'
        + '</div></div>';
    },
    neonarena: function () {
      return '<div class="mock mock--neon">'
        + '<span class="mock__tag mono">NEON ARENA · 3D</span>'
        + '<div class="mock-neon"><div class="mn-stage">'
        + '<div class="mn-hp"><b class="mono">P1</b><span class="mn-hp__bar"><i></i></span></div>'
        + '<div class="mn-hp mn-hp--r"><b class="mono">CPU</b><span class="mn-hp__bar"><i style="--hp:62%"></i></span></div>'
        + '<div class="mn-fighters"><i class="mn-f mn-f--a"></i><i class="mn-f mn-f--b"></i></div>'
        + '<span class="mn-title mono">NEON<br>ARENA</span>'
        + '<span class="mn-pad mono">JAB · KICK · SUPER</span>'
        + '</div></div></div>';
    },
    terminal: function () {
      return '<div class="mock mock--term">'
        + '<span class="mock__tag mono">4VILL-PERSONAL</span>'
        + '<div class="mterm">'
        + '<div class="mock-browser__bar"><i></i><i></i><i></i><span class="mono">java</span></div>'
        + '<pre class="mterm__body mono"><span class="c">$</span> java -jar 4vill.jar\n<span class="g">[ok]</span> old build loaded\n<span class="g">[ok]</span> paused for now<span class="mterm__cur">▌</span></pre>'
        + '</div></div>';
    },
    clicker: function () {
      return '<div class="mock mock--clicker">'
        + '<span class="mock__tag mono">ANIME CLICKER</span>'
        + '<div class="mclick"><span class="mclick__count mono">× 128</span><span class="mclick__btn"><b>CLICK</b></span><span class="mclick__lvl mono">LEVEL 04</span></div>'
        + '</div>';
    },
    lingo: function () {
      return '<div class="mock mock--lingo">'
        + '<span class="mock__tag mono">LINGOQUEST</span>'
        + '<div class="mlingo"><span class="mlingo__b mono">Hola!</span><span class="mlingo__b mlingo__b--b mono">こんにちは</span><span class="mlingo__bar"><i></i></span><span class="mlingo__foot mono">LESSON 3 · ON PAUSE</span></div>'
        + '</div>';
    }
  };
  var ART_BG = { azurewaves: "azure", billbook: "bill", ironyard: "gym", true60: "true" };

  function artClass(p) {
    var b = ART_BG[p.id];
    return b ? "project__art--" + b : "";
  }
  function artHtml(p) {
    var img = p.image || ("art:" + p.id);
    if (img.indexOf("art:") === 0) {
      var fn = ART[img.slice(4)];
      if (fn) return fn();
      if (typeof fn === "string") return fn;
    }
    return '<img class="project__img" src="' + esc(img) + '" alt="" loading="lazy" decoding="async">';
  }

  function statusBadge(status) {
    var s = (status && STATUSES.indexOf(status) > -1) ? status : "pending";
    return '<span class="status-badge status-badge--' + s + '"><i aria-hidden="true"></i>' + esc(t("status." + s)) + '</span>';
  }

  function linkBtn(l, small) {
    var label = l.labelKey ? t(l.labelKey) : (l.label || l.href);
    var mail = l.href.indexOf("mailto:") === 0;
    return '<a class="btn ' + (l.ghost ? "btn--ghost" : "btn--acid") + (small ? " btn--sm" : "") + '" href="' + esc(l.href) + '"'
      + (mail ? "" : ' target="_blank" rel="noopener noreferrer"')
      + ' data-sfx="whoosh">' + esc(label) + (mail ? mailIcon : arrowExt) + '</a>';
  }

  function cardHtml(p, i) {
    var name = esc(p.name);
    var tag = t("p." + p.id + ".tag", null, p.tag || "");
    var desc = t("p." + p.id + ".desc", null, p.desc || "");
    var links = (p.links || []).map(function (l) { return linkBtn(l, true); }).join("");
    return '<article class="project" data-id="' + esc(p.id) + '" data-status="' + esc(p.status) + '" data-tilt data-reveal style="--d:' + (i % 2) + '">'
      + '<div class="project__art ' + artClass(p) + '" aria-hidden="true">' + artHtml(p) + '</div>'
      + '<div class="project__body">'
      + '<div class="project__top"><span class="project__num mono">P.' + pad(i + 1) + '</span>' + statusBadge(p.status) + '</div>'
      + '<h3 class="project__title"><button type="button" class="project__title-btn" data-open-project="' + esc(p.id) + '" aria-label="' + esc(t("card.openAria", { name: p.name })) + '">' + name + '</button></h3>'
      + (tag ? '<span class="project__tag mono">' + esc(tag) + '</span>' : '')
      + '<p class="project__desc">' + esc(desc) + '</p>'
      + '<div class="project__actions">'
      + '<button type="button" class="btn btn--ghost btn--sm" data-open-project="' + esc(p.id) + '">' + esc(t("card.details")) + arrowNext + '</button>'
      + links
      + '</div></div></article>';
  }

  /* ---------- render ---------- */
  var host, filtersEl, emptyEl, futureEl, dlg;
  var filter = "all";
  var firstRender = true;
  var currentId = null;

  function countFor(status) {
    if (status === "all") return D.projects.length;
    var n = 0;
    for (var i = 0; i < D.projects.length; i++) if (D.projects[i].status === status) n++;
    return n;
  }

  function renderFilters() {
    if (!filtersEl) return;
    filtersEl.innerHTML = STATUSES.map(function (s) {
      return '<button type="button" class="filter" data-filter="' + s + '" aria-pressed="' + (filter === s ? "true" : "false") + '" data-count="' + countFor(s) + '" data-sfx="pop">'
        + '<span>' + esc(s === "all" ? t("filter.all") : t("status." + s, null, s)) + '</span><b>' + pad(countFor(s)) + '</b></button>';
    }).join("");
  }

  function searchText() {
    var s = document.querySelector("[data-search]");
    return (s && s.value ? s.value : "").trim().toLowerCase();
  }
  function applyFilter() {
    if (!host) return;
    var cards = host.querySelectorAll(".project");
    var q = searchText();
    var shown = 0;
    for (var i = 0; i < cards.length; i++) {
      var ok = filter === "all" || cards[i].getAttribute("data-status") === filter;
      if (ok && q) {
        var txt = (cards[i].textContent || "").toLowerCase();
        ok = txt.indexOf(q) > -1;
      }
      cards[i].hidden = !ok;
      if (ok) {
        shown++;
        cards[i].classList.add("is-in");
      }
    }
    if (emptyEl) emptyEl.hidden = shown !== 0;
    if (filtersEl) {
      var bs = filtersEl.querySelectorAll("[data-filter]");
      for (var j = 0; j < bs.length; j++) bs[j].setAttribute("aria-pressed", bs[j].getAttribute("data-filter") === filter ? "true" : "false");
    }
  }

  function renderFuture() {
    if (!futureEl) return;
    var list = D.future || [];
    futureEl.innerHTML = list.map(function (f, i) {
      var title = t("future." + f.id + ".title", null, f.title || "");
      var desc = t("future." + f.id + ".desc", null, f.desc || "");
      return '<li class="coming" data-tilt data-reveal style="--d:' + (i % 2) + '">'
        + '<span class="coming__num mono">N.' + pad(i + 1) + '</span>'
        + '<div class="coming__main">'
        + '<div class="coming__top"><h3 class="coming__title">' + esc(title) + '</h3>' + statusBadge(f.status || "pending") + '</div>'
        + (desc ? '<p class="coming__desc">' + esc(desc) + '</p>' : '')
        + '</div>'
        + '<span class="coming__spark" aria-hidden="true"><svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round"><path d="M24 6v11M24 31v11M6 24h11M31 24h11M11 11l7 7M30 30l7 7M37 11l-7 7M18 30l-7 7"/></svg></span>'
        + '</li>';
    }).join("");
  }

  function renderAll(soft) {
    if (!host) return;
    host.innerHTML = (D.projects || []).map(cardHtml).join("");
    renderFilters();
    renderFuture();
    if (soft || !firstRender) {
      /* already-loaded page: show cards at once, then let motion add tilt */
      var cards = host.querySelectorAll(".project");
      for (var i = 0; i < cards.length; i++) cards[i].classList.add("is-in");
    }
    var stat = document.querySelector("[data-count-projects]");
    if (stat) {
      stat.setAttribute("data-count", String(D.projects.length));
      if (!firstRender) stat.textContent = pad(D.projects.length);
    }
    applyFilter();
    firstRender = false;
    if (soft && window.FrzMotion && window.FrzMotion.scan) window.FrzMotion.scan(document);
    if (currentId && dlg && dlg.open) fillDialog(currentId);
  }

  /* ---------- detail dialog ---------- */
  function byId(id) {
    for (var i = 0; i < D.projects.length; i++) if (D.projects[i].id === id) return D.projects[i];
    return null;
  }
  function askHref(p) {
    var email = (D.contact && D.contact.email) || "suraj.net4@gmail.com";
    var subject = t("dlg.askSubject", { name: p.name });
    var body = "Hi Frz,\n\nI want to know more about " + p.name + ".\n";
    return "mailto:" + email + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
  }
  function fillDialog(id) {
    var p = byId(id);
    if (!p || !dlg) return;
    var q = function (sel) { return dlg.querySelector(sel); };
    var art = q("[data-dlg-art]");
    art.className = "pdlg__art " + artClass(p);
    art.innerHTML = artHtml(p);
    var st = q("[data-dlg-status]");
    var s = (p.status && STATUSES.indexOf(p.status) > -1) ? p.status : "pending";
    st.className = "status-badge status-badge--" + s;
    st.innerHTML = '<i aria-hidden="true"></i>' + esc(t("status." + s));
    q("[data-dlg-tag]").textContent = t("p." + p.id + ".tag", null, p.tag || "");
    q("[data-dlg-name]").textContent = p.name;
    q("[data-dlg-desc]").textContent = t("p." + p.id + ".desc", null, p.desc || "");
    var learn = t("p." + p.id + ".learn", null, p.learned || "");
    var next = t("p." + p.id + ".next", null, p.next || "");
    var lr = q("[data-dlg-learn-row]"), nr = q("[data-dlg-next-row]");
    q("[data-dlg-learn]").textContent = learn;
    q("[data-dlg-next]").textContent = next;
    lr.hidden = !learn;
    nr.hidden = !next;
    q(".pdlg__rows").hidden = !(learn || next);
    var note = t("p." + p.id + ".note", null, p.note || "");
    var noteEl = q("[data-dlg-note]");
    noteEl.textContent = note;
    noteEl.hidden = !note;
    var links = (p.links || []).map(function (l) { return linkBtn(l, false); }).join("");
    if (!links) links = linkBtn({ labelKey: "link.ask", href: askHref(p) }, false);
    q("[data-dlg-links]").innerHTML = links;
  }
  function openProject(id) {
    if (!dlg || !byId(id)) return;
    currentId = id;
    fillDialog(id);
    if (typeof dlg.showModal === "function") {
      if (!dlg.open) dlg.showModal();
    } else {
      dlg.setAttribute("open", "");
    }
  }
  function closeDialog() {
    if (!dlg) return;
    if (typeof dlg.close === "function") { if (dlg.open) dlg.close(); }
    else dlg.removeAttribute("open");
  }

  /* ---------- events ---------- */
  function init() {
    host = document.querySelector("[data-projects]");
    filtersEl = document.querySelector("[data-filters]");
    emptyEl = document.querySelector("[data-filter-empty]");
    futureEl = document.querySelector("[data-future]");
    dlg = document.getElementById("project-dialog");
    if (!host) return;
    var searchEl = document.querySelector("[data-search]");
    if (searchEl) {
      searchEl.setAttribute("placeholder", t("work.searchPh"));
      searchEl.addEventListener("input", function () { applyFilter(); });
    }
    renderAll(false);

    document.addEventListener("click", function (e) {
      if (!e.target || !e.target.closest) return;
      var f = e.target.closest("[data-filter]");
      if (f) {
        var nf = f.getAttribute("data-filter");
        if (nf === filter) return;
        filter = nf;
        applyFilter();
        return;
      }
      var o = e.target.closest("[data-open-project]");
      if (o) {
        e.preventDefault();
        openProject(o.getAttribute("data-open-project"));
        return;
      }
      var card = e.target.closest(".project");
      if (card && !e.target.closest("a, button")) {
        openProject(card.getAttribute("data-id"));
        return;
      }
      if (e.target.closest("[data-dlg-close]")) { closeDialog(); return; }
      if (dlg && e.target === dlg) closeDialog();
    });

    document.addEventListener("keydown", function (e) {
      if ((e.key === "Escape" || e.key === "Esc") && dlg && dlg.open) { closeDialog(); }
    });

    document.addEventListener("frz:lang", function () { renderAll(true); });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();

  window.FrzProjects = { open: openProject, close: closeDialog, render: renderAll };
})();
