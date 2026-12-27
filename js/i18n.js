/* =========================================================
   Frz site — FrzI18n
   Language engine + English strings.
   Other languages live in js/lang/<code>.js and load only when picked.
   HTML marks text with:
     data-i18n="key"        -> text
     data-i18n-html="key"   -> text with simple markup (<br>, <em>, <span>)
     data-i18n-aria="key"   -> aria-label
     data-i18n-title="key"  -> title
   ========================================================= */
window.FrzI18n = (function () {
  "use strict";

  var LANGS = [
    { code: "en", name: "English", dir: "ltr" },
    { code: "hi", name: "हिंदी", dir: "ltr" },
    { code: "es", name: "Español", dir: "ltr" },
    { code: "fr", name: "Français", dir: "ltr" },
    { code: "de", name: "Deutsch", dir: "ltr" },
    { code: "pt", name: "Português", dir: "ltr" },
    { code: "ru", name: "Русский", dir: "ltr" },
    { code: "ja", name: "日本語", dir: "ltr" },
    { code: "ar", name: "العربية", dir: "rtl" }
  ];

  var EN = {
    "meta.title": "Frz (4vill) — Business apps, automations, websites and tools",
    "meta.desc": "Frz (4vill) builds business apps, automations, websites and tools. One-page gym or shop site from Rs 499. Email: suraj.net4@gmail.com",

    "skip": "Skip to my work",
    "brand.aria": "Frz, 4vill. Go to home.",
    "nav.main": "Main",
    "nav.home": "Home",
    "nav.work": "Work",
    "nav.deals": "Deals",
    "theme.group": "Theme",
    "theme.night": "Night",
    "theme.light": "Light",
    "theme.crt": "CRT",
    "theme.ocean": "Ocean",
    "theme.sunset": "Sunset",
    "lang.label": "Language",
    "discord": "Discord",
    "sound.on": "Sound on",
    "sound.off": "Sound off",
    "sound.onAria": "Sound is on. Turn sound off.",
    "sound.offAria": "Sound is off. Turn sound on.",
    "discord.soon": "The Discord link is coming soon.",
    "toast.close": "Dismiss",
    "secret.konami": "Secret code found.",
    "secret.brand": "You found the secret.",
    "top.aria": "Back to top",

    "hero.where": "India · Night shift",
    "hero.tag_html": "I build <span class=\"hl\">business apps</span>, websites, automations and <span class=\"hl-underline\">tools</span>.",
    "hero.cta1": "See my work",
    "hero.cta2": "Work with me",
    "hero.scroll": "Scroll",
    "hero.scrollAria": "Scroll down to about me",
    "m.websites": "Websites",
    "m.apps": "Business apps",
    "m.automations": "Automations",
    "m.tools": "Tools",
    "m.offline": "Offline billing",
    "m.onepage": "One-page sites",

    "about.kicker": "01 — The workshop",
    "about.title_html": "Built solo.<br>Shipped fast.<br><em>A whole workshop.</em>",
    "about.lead": "I build business apps, automations, websites and tools for shops, gyms and small teams.",
    "about.a": "I take an idea from first sketch to a live link.",
    "about.b": "I build it, ship it, and fix it fast.",
    "stat.one": "Solo builder",
    "stat.projects": "Projects out in the wild",
    "stat.price": "One-page site starts at",
    "stat.middle": "Middlemen",

    "work.kicker": "02 — The work",
    "work.title_html": "Built at night.<br><em>Out in the wild.</em>",
    "work.intro": "Real things I made alone. Pick a tab, or tap any card to open its story.",
    "work.searchAria": "Search projects",
    "work.searchPh": "Search projects…",
    "filter.label": "Filter projects by status",
    "filter.all": "All",
    "status.finished": "Finished",
    "status.ongoing": "Ongoing",
    "status.paused": "Paused",
    "status.pending": "Pending",
    "filter.empty": "Nothing here yet.",
    "card.details": "Details",
    "card.personal": "Personal project",
    "card.openAria": "Open details for {name}",

    "next.kicker": "03 — Next up",
    "next.title_html": "On the bench.<br><em>Next up.</em>",
    "next.intro": "Fresh ideas and new builds. They land here as they start.",
    "future.more.title": "More coming soon",
    "future.more.desc": "New projects are on the bench. They will land here when they start.",

    "deals.kicker": "04 — The deals",
    "deals.title_html": "Plain prices.<br><em>No monthly fee.</em>",
    "deals.intro": "Pick a service and tap \"Get this\". Your email app opens with the subject filled in. You can change the message before you send it.",
    "ask": "Price on ask",
    "deal.cta": "Get this",
    "deal1.pill": "First month free",
    "deal1.name": "One-page gym or shop website",
    "deal1.desc": "A single page for your gym or shop. Fast on a phone, easy to read, easy to find your WhatsApp or UPI.",
    "deal1.t1": "First month free.",
    "deal1.t2": "Then Rs 100 per change: text, timings, prices, photos, offers.",
    "deal1.t3": "No monthly fee.",
    "deal1.t4": "Own domain option: the domain fee is paid by you, yearly.",
    "deal1.per": "one-page site",
    "deal2.pill": "Business app",
    "deal2.name": "Business app",
    "deal2.desc": "A simple app for your shop or work: bills, stock, customers or daily records. It works offline on a phone.",
    "deal2.per": "tell me what you need",
    "deal3.pill": "Automation",
    "deal3.name": "Automation",
    "deal3.desc": "I connect the steps that repeat every day: orders, alerts, reports and updates. It runs by itself.",
    "deal3.per": "tell me what you need",
    "deal4.pill": "Custom build",
    "deal4.name": "Custom website, tool or app",
    "deal4.desc": "Tell me what you need and what it should do. I will reply with a price and a plan.",
    "deal4.per": "tell me what you need",
    "how.label": "How it works",
    "how.1b": "You email me.",
    "how.1s": "Use a \"Get this\" button above.",
    "how.2b": "I send a first look.",
    "how.2s": "You see the work before you pay.",
    "how.3b": "You pay only when you like it.",
    "how.3s": "That is the whole deal.",

    "contact.kicker": "05 — Say hi",
    "contact.title_html": "Got a shop, a gym,<br>or an idea?<br><em>Message me.</em>",
    "contact.mailLabel": "Business email",
    "contact.emailBtn": "Message me",
    "contact.copy": "Copy email",
    "contact.copied": "Copied!",
    "contact.copiedMsg": "{email} copied to clipboard.",
    "contact.copyFail": "Could not copy. Please select the email and copy it by hand.",
    "contact.discord": "Add me on Discord",
    "contact.note": "No form. No bot. Your message comes straight to me.",

    "footer.made": "Made by",
    "footer.rights": "All rights reserved",
    "footer.nav": "Footer",
    "footer.email": "Email",
    "footer.github": "GitHub",
    "footer.top": "Back to top",

    "dlg.close": "Close",
    "dlg.what": "What it is",
    "dlg.status": "Status",
    "dlg.learned": "What I learned",
    "dlg.next": "What is next",
    "dlg.ask": "Ask me about it",
    "dlg.askSubject": "Question about {name}",

    "link.open": "Open it",
    "link.guide": "Read the guide",
    "link.sample": "Open live sample",
    "link.channel": "Open the channel",
    "link.code": "See the code",
    "link.ask": "Ask me about it",

    "p.azurewaves.tag": "Music app",
    "p.azurewaves.desc": "A music app I am building right now. Some parts work, some are still on the bench.",
    "p.azurewaves.learn": "I am learning how to keep audio smooth on a low-end PC.",
    "p.azurewaves.next": "Finish the player and ship a first build.",
    "p.azure.tag": "App · Windows 11 · personal",
    "p.azure.desc": "A light, fast Discord client for Windows 11. Written in Rust, with no Electron and no web view.",
    "p.azure.learn": "Rust and egui can make a desktop app that starts quick and stays small.",
    "p.azure.next": "Small fixes only. No big update planned.",
    "p.billbook.tag": "Web app · works offline",
    "p.billbook.desc": "A free offline bill maker for small shops in India. It works offline, puts a UPI QR on every bill, and shares the bill on WhatsApp.",
    "p.billbook.learn": "Offline first matters in shops with a weak network.",
    "p.billbook.next": "Small fixes and updates only.",
    "p.azureboost.tag": "App · Windows 11 · personal",
    "p.azureboost.desc": "A small Windows 11 helper. It frees RAM in one safe click and shows live gauges for RAM, CPU, GPU, temperature and game FPS.",
    "p.azureboost.learn": "A gauge should speak plain words, not just show numbers.",
    "p.azureboost.next": "Small fixes only.",
    "p.uhdboost.tag": "Minecraft mod · client-side · personal",
    "p.uhdboost.desc": "A client-side Minecraft performance mod for low-end laptops: Intel UHD 620 graphics and 8 GB RAM. I am still tuning it.",
    "p.uhdboost.learn": "On an integrated GPU the cost is fill rate and shared memory, not triangle count.",
    "p.uhdboost.next": "Keep tuning the render scale and culling so the FPS holds steady.",
    "p.frzsite.tag": "This site · this site",
    "p.frzsite.desc": "This site. Built from a few plain HTML, CSS and JavaScript files. It has themes, nine languages, a sound switch and this project book.",
    "p.frzsite.learn": "A page can feel alive with only HTML, CSS and a little JavaScript.",
    "p.frzsite.next": "New themes, new projects and the Discord link.",
    "p.true60.tag": "YouTube · 2D animation · personal",
    "p.true60.desc": "My YouTube Shorts channel. True stories, told in 60 seconds, drawn in 2D animation.",
    "p.true60.learn": "A story lands harder when it is tight and short.",
    "p.true60.next": "More stories and better animation.",
    "p.true60.note": "Personal project. Not for sale.",
    "p.ironyard.tag": "Sample website · one page",
    "p.ironyard.desc": "A one-page demo website for a made-up gym. It shows plans, classes and timings, with a WhatsApp button to message the gym.",
    "p.ironyard.learn": "A small gym needs few words and one clear button.",
    "p.ironyard.next": "The base for real gym and shop websites.",
    "p.neonarena.tag": "Game · 3D WebGL",
    "p.neonarena.desc": "A mobile-first 3D fighting game that runs in the browser. Built with WebGL and no libraries.",
    "p.neonarena.learn": "How to make a 3D game run in a phone browser with no libraries at all.",
    "p.neonarena.next": "No big update planned. Finished for now.",
    "p.fourvill.tag": "Java · older project",
    "p.fourvill.desc": "An older Java project. I am not working on it right now.",
    "p.fourvill.learn": "Old code shows what to do better next time.",
    "p.fourvill.next": "On pause. I may open it again.",
    "p.animeclicker.tag": "Game · HTML · older project",
    "p.animeclicker.desc": "A small clicker game made in HTML for fun.",
    "p.animeclicker.learn": "How to keep a small game fun with a few simple rules.",
    "p.animeclicker.next": "Done. No update planned.",
    "p.lingoquent.tag": "Game idea · on pause",
    "p.lingoquent.desc": "An older language-learning game idea. It is on pause for now.",
    "p.lingoquent.learn": "Learning works better in small steps.",
    "p.lingoquent.next": "On pause. It needs a new plan."
  };

  var dicts = { en: EN };
  var listeners = [];
  var current = "en";

  function meta(code) {
    for (var i = 0; i < LANGS.length; i++) if (LANGS[i].code === code) return LANGS[i];
    return LANGS[0];
  }
  function t(key, vars, fallback) {
    var d = dicts[current] || {};
    var s = d[key];
    if (s === undefined) s = EN[key];
    if (s === undefined) s = fallback !== undefined ? fallback : key;
    if (vars) {
      s = s.replace(/\{(\w+)\}/g, function (m, k) { return vars[k] !== undefined ? vars[k] : m; });
    }
    return s;
  }
  function add(code, dict) {
    dicts[code] = dict;
  }
  function apply(root) {
    root = root || document;
    var i, el, list;
    list = root.querySelectorAll("[data-i18n]");
    for (i = 0; i < list.length; i++) { el = list[i]; el.textContent = t(el.getAttribute("data-i18n")); }
    list = root.querySelectorAll("[data-i18n-html]");
    for (i = 0; i < list.length; i++) { el = list[i]; el.innerHTML = t(el.getAttribute("data-i18n-html")); }
    list = root.querySelectorAll("[data-i18n-aria]");
    for (i = 0; i < list.length; i++) { el = list[i]; el.setAttribute("aria-label", t(el.getAttribute("data-i18n-aria"))); }
    list = root.querySelectorAll("[data-i18n-title]");
    for (i = 0; i < list.length; i++) { el = list[i]; el.setAttribute("title", t(el.getAttribute("data-i18n-title"))); }
  }

  var fontsAdded = {};
  function loadFonts(code) {
    if (fontsAdded[code] || code === "en" || code === "es" || code === "fr" || code === "de" || code === "pt") return;
    fontsAdded[code] = true;
    var fam = { hi: "Noto+Sans+Devanagari:wght@500;700;800", ja: "Noto+Sans+JP:wght@500;700;800", ar: "Noto+Sans+Arabic:wght@500;700;800", ru: "Noto+Sans:wght@500;700;800" }[code];
    if (!fam) return;
    var l = document.createElement("link");
    l.rel = "stylesheet";
    l.href = "https://fonts.googleapis.com/css2?family=" + fam + "&display=swap";
    document.head.appendChild(l);
  }

  function emit() {
    document.dispatchEvent(new CustomEvent("frz:lang", { detail: { lang: current } }));
    for (var i = 0; i < listeners.length; i++) { try { listeners[i](current); } catch (e) {} }
  }

  function finish(code) {
    current = code;
    try { localStorage.setItem("frz-lang", code); } catch (e) {}
    var m = meta(code);
    var root = document.documentElement;
    root.setAttribute("lang", code);
    root.setAttribute("dir", m.dir);
    document.title = t("meta.title");
    var md = document.querySelector('meta[name="description"]');
    if (md) md.setAttribute("content", t("meta.desc"));
    var ogt = document.querySelector('meta[property="og:title"]');
    if (ogt) ogt.setAttribute("content", t("meta.title"));
    var ogd = document.querySelector('meta[property="og:description"]');
    if (ogd) ogd.setAttribute("content", t("meta.desc"));
    apply(document);
    emit();
  }

  function setLang(code, silent) {
    if (!meta(code) || code === current) { if (code === current) finish(code); return Promise.resolve(code); }
    if (dicts[code]) { finish(code); return Promise.resolve(code); }
    return new Promise(function (resolve) {
      var s = document.createElement("script");
      s.src = "js/lang/" + code + ".js";
      s.onload = function () { loadFonts(code); finish(code); resolve(code); };
      s.onerror = function () { s.remove(); resolve(current); };
      document.head.appendChild(s);
    });
  }

  function init() {
    var start = "en";
    try { start = localStorage.getItem("frz-lang") || "en"; } catch (e) {}
    if (!meta(start)) start = "en";
    if (start !== "en") setLang(start); else finish("en");
  }

  return {
    LANGS: LANGS,
    t: t,
    add: add,
    apply: apply,
    init: init,
    setLang: setLang,
    onChange: function (cb) { if (typeof cb === "function") listeners.push(cb); },
    get lang() { return current; },
    get dir() { return meta(current).dir; }
  };
})();
