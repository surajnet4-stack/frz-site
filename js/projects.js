/* Frz site — project card helpers.
   Builds the waveform bars in the AzureWaves player mock.
   Card tilt, reveal and sounds are handled in motion.js. */
(function () {
  "use strict";

  function buildWave(host) {
    var n = 28;
    var frag = document.createDocumentFragment();
    for (var i = 0; i < n; i++) {
      var bar = document.createElement("i");
      /* smooth, repeatable "audio" shape so it looks the same on every load */
      var h = 0.22 + 0.78 * Math.abs(Math.sin(i * 0.55) * Math.cos(i * 0.21 + 0.6));
      bar.style.setProperty("--h", h.toFixed(3));
      bar.style.animationDelay = (-(i % 7) * 0.11).toFixed(2) + "s";
      frag.appendChild(bar);
    }
    host.appendChild(frag);
  }

  var hosts = document.querySelectorAll("[data-wave]");
  for (var i = 0; i < hosts.length; i++) buildWave(hosts[i]);
})();
