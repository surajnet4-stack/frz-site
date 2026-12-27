/* =========================================================
   Frz site — secret features (Easter eggs)
   ---------------------------------------------------------
   - Konami code: up, up, down, down, left, right, left, right
   - Click the brand mark 5 times
   The note text comes from the i18n keys
   secret.konami and secret.brand.
   Loaded on every page (see src/footer.html).
   ========================================================= */
(function () {
  "use strict";

  var I = window.FrzI18n;
  function t(key, fallback) {
    return I ? I.t(key, null, fallback) : fallback;
  }
  function note(text) {
    if (window.FrzApp && window.FrzApp.toast) window.FrzApp.toast(text);
  }

  /* Konami code */
  var KEYS = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight"];
  var buf = [];
  document.addEventListener("keydown", function (e) {
    if (KEYS.indexOf(e.key) === -1) return;
    buf.push(e.key);
    if (buf.length > KEYS.length) buf.shift();
    if (buf.join(",") === KEYS.join(",")) {
      buf = [];
      note(t("secret.konami", "Secret code found."));
    }
  });

  /* brand mark, five clicks */
  var brand = document.querySelector(".brand__mark");
  if (brand) {
    var n = 0;
    brand.addEventListener("click", function () {
      n++;
      if (n >= 5) {
        n = 0;
        note(t("secret.brand", "You found the secret."));
      }
    });
  }
})();
