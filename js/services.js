/* Frz site — contact helpers.
   "Copy email" button: copies the business email and shows a short status.
   The chime sound is played by motion.js (data-sfx="chime"). */
(function () {
  "use strict";

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function (resolve, reject) {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.top = "-1000px";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      ta.setSelectionRange(0, text.length);
      var ok = false;
      try { ok = document.execCommand("copy"); } catch (e) {}
      document.body.removeChild(ta);
      if (ok) resolve(); else reject(new Error("copy failed"));
    });
  }

  document.addEventListener("click", function (e) {
    var btn = e.target && e.target.closest ? e.target.closest("[data-copy-email]") : null;
    if (!btn) return;

    var email = btn.getAttribute("data-copy-email") || "";
    var label = btn.querySelector("[data-copy-label]");
    var status = document.querySelector("[data-copy-status]");
    var oldLabel = label ? label.textContent : "";

    copyText(email).then(function () {
      btn.classList.add("is-copied");
      if (label) label.textContent = "Copied!";
      if (status) status.textContent = email + " copied to clipboard.";
      clearTimeout(btn._copyTimer);
      btn._copyTimer = setTimeout(function () {
        btn.classList.remove("is-copied");
        if (label) label.textContent = oldLabel || "Copy email";
        if (status) status.textContent = "";
      }, 2400);
    }).catch(function () {
      if (status) status.textContent = "Could not copy. Please select the email and copy it by hand.";
    });
  });
})();
