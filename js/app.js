/* =========================================================
   Frz site — app shell
   Theme switcher (saved in localStorage), language switcher,
   Discord buttons, toast, footer year.
   ========================================================= */
(function () {
  "use strict";

  var root = document.documentElement;
  var I = window.FrzI18n;
  var D = window.FRZ_DATA || { contact: {} };
  var THEMES = ["night", "light", "crt", "ocean", "sunset"];
  var THEME_COLOR = { night: "#0b0c0a", light: "#f3eee1", crt: "#020803", ocean: "#04131f", sunset: "#170b20" };

  function $(s, c) { return (c || document).querySelector(s); }
  function $$(s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); }

  /* ---------- toast ---------- */
  var toastTimer = 0;
  function toast(text) {
    var el = $("#toast");
    if (!el) return;
    var span = el.querySelector("[data-toast-text]");
    if (span) span.textContent = text;
    el.hidden = false;
    /* restart the entrance animation */
    el.style.animation = "none";
    void el.offsetWidth;
    el.style.animation = "";
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.hidden = true; }, 3200);
  }
  document.addEventListener("click", function (e) {
    if (e.target && e.target.closest && e.target.closest("[data-toast-close]")) {
      var el = $("#toast");
      if (el) el.hidden = true;
    }
  });

  /* ---------- theme ---------- */
  var animTimer = 0;
  function setTheme(name, animate) {
    if (THEMES.indexOf(name) === -1) name = "night";
    if (animate && root.getAttribute("data-theme") !== name) {
      root.classList.add("theme-anim");
      clearTimeout(animTimer);
      animTimer = setTimeout(function () { root.classList.remove("theme-anim"); }, 650);
    }
    root.setAttribute("data-theme", name);
    try { localStorage.setItem("frz-theme", name); } catch (e) {}
    var meta = $('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", THEME_COLOR[name]);
    $$("[data-theme-btn]").forEach(function (b) {
      b.setAttribute("aria-pressed", b.getAttribute("data-theme-btn") === name ? "true" : "false");
    });
    root.classList.remove("is-loading");
    document.dispatchEvent(new CustomEvent("frz:theme", { detail: { theme: name } }));
  }
  document.addEventListener("click", function (e) {
    var b = e.target && e.target.closest ? e.target.closest("[data-theme-btn]") : null;
    if (b) setTheme(b.getAttribute("data-theme-btn"), true);
  });

  /* ---------- language ---------- */
  var select = $("[data-lang-select]");
  function syncSelect(code) {
    if (select && select.value !== code) select.value = code;
    if (I) I.apply(document);
  }
  if (select) {
    select.addEventListener("change", function () {
      var code = select.value;
      if (I) I.setLang(code);
    });
  }
  if (I) {
    I.onChange(function (code) { syncSelect(code); });
  }

  /* ---------- Discord (link lives in js/data.js -> contact.discord) ---------- */
  function bindDiscord() {
    var url = (D.contact && D.contact.discord) || "#";
    var live = url && url !== "#";
    $$("[data-discord]").forEach(function (a) {
      a.setAttribute("href", url);
      if (live) {
        a.setAttribute("target", "_blank");
        a.setAttribute("rel", "noopener noreferrer");
        a.classList.remove("is-coming");
      } else {
        a.removeAttribute("target");
        a.classList.add("is-coming");
        if (!a.getAttribute("role")) a.setAttribute("role", "button");
      }
    });
    document.addEventListener("click", function (e) {
      var a = e.target && e.target.closest ? e.target.closest("[data-discord]") : null;
      if (!a) return;
      var u = (D.contact && D.contact.discord) || "#";
      if (!u || u === "#") {
        e.preventDefault();
        toast(I ? I.t("discord.soon") : "The Discord link is coming soon.");
      }
    });
  }

  /* ---------- footer year ---------- */
  function year() {
    $$("[data-year]").forEach(function (el) { el.textContent = String(new Date().getFullYear()); });
  }

  function init() {
    var saved = root.getAttribute("data-theme") || "night";
    setTheme(saved, false);
    if (I) {
      I.init();
      syncSelect(I.lang);
    }
    bindDiscord();
    year();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();

  window.FrzApp = { toast: toast, setTheme: setTheme, bindDiscord: bindDiscord };
})();
