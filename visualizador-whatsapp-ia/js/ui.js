/* ==========================================================================
   Utilidades compartidas de interfaz
   ========================================================================== */
(function () {
  'use strict';
  var App = window.App = window.App || {};
  App.modules = App.modules || {};

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function badge(status, text) {
    var label = text || (App.data.statusLabels[status] || status);
    return '<span class="badge badge-' + status + '">' + esc(label) + '</span>';
  }

  function techBlock(text, title) {
    return '<div class="tech-block"><div class="tech-title">' + App.icons.svg('code', 14) + ' ' +
      esc(title || 'Detalle técnico') + '</div>' + esc(text) + '</div>';
  }

  var toastTimer = null;
  function toast(msg) {
    var t = document.getElementById('toast');
    if (!t) return;
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove('show'); }, 2200);
  }

  /* Reemplaza el ícono y texto de un botón Reproducir/Pausar */
  function setPlayButton(btn, playing, playText, pauseText) {
    if (!btn) return;
    btn.innerHTML = App.icons.svg(playing ? 'pause' : 'play', 18) +
      '<span>' + esc(playing ? (pauseText || 'Pausar') : (playText || 'Reproducir')) + '</span>';
    btn.setAttribute('aria-pressed', playing ? 'true' : 'false');
  }

  /* Anima un valor de 0 a 1 en "ms" milisegundos con requestAnimationFrame */
  function tween(ms, onFrame, onDone) {
    var start = null, cancelled = false;
    function frame(ts) {
      if (cancelled) return;
      if (start === null) start = ts;
      var p = Math.min(1, (ts - start) / ms);
      var e = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2; // easeInOutQuad
      onFrame(e);
      if (p < 1) requestAnimationFrame(frame);
      else if (onDone) onDone();
    }
    requestAnimationFrame(frame);
    return { cancel: function () { cancelled = true; } };
  }

  function prefersReducedMotion() {
    return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  App.ui = {
    esc: esc, badge: badge, techBlock: techBlock, toast: toast,
    setPlayButton: setPlayButton, tween: tween, reducedMotion: prefersReducedMotion
  };
})();

