/* ==========================================================================
   Iconos SVG (trazo simple, 24x24). Sin dependencias externas.
   Uso en HTML:  <i data-icon="nombre"></i>  → se reemplaza al iniciar.
   ========================================================================== */
(function () {
  'use strict';

  var P = {
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-6.5 8-6.5s8 2.5 8 6.5"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.6 3-5.8 6.5-5.8s6.5 2.2 6.5 5.8"/><path d="M16 4.6a3.5 3.5 0 0 1 0 6.8M18 14.6c2.2.7 3.5 2.6 3.5 5.4"/>',
    chat: '<path d="M20.5 11.6a8.4 8.4 0 0 1-12.3 7.5L3.5 20.5l1.4-4.5a8.4 8.4 0 1 1 15.6-4.4z"/>',
    whatsapp: '<path d="M20.5 11.6a8.4 8.4 0 0 1-12.3 7.5L3.5 20.5l1.4-4.5a8.4 8.4 0 1 1 15.6-4.4z"/><path d="M9 8.5c0 3.3 2.7 6.5 6.3 6.8l1-1.4-1.9-1-1 .8a4.3 4.3 0 0 1-2.4-2.4l.8-1-1-1.9z"/>',
    workflow: '<rect x="3" y="3" width="6" height="6" rx="1.5"/><rect x="15" y="3" width="6" height="6" rx="1.5"/><rect x="15" y="15" width="6" height="6" rx="1.5"/><path d="M9 6h6M18 9v6M6 9v5a3 3 0 0 0 3 3h6"/>',
    sparkle: '<path d="M11 3l1.9 5.1L18 10l-5.1 1.9L11 17l-1.9-5.1L4 10l5.1-1.9z"/><path d="M18.5 14.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8z"/>',
    database: '<ellipse cx="12" cy="5.5" rx="8" ry="3"/><path d="M4 5.5v13c0 1.7 3.6 3 8 3s8-1.3 8-3v-13"/><path d="M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',
    headset: '<path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="2.5" y="14" width="4.5" height="6.5" rx="1.8"/><rect x="17" y="14" width="4.5" height="6.5" rx="1.8"/><path d="M19 20.5c0 1-1.5 1.5-4 1.5"/>',
    shield: '<path d="M12 3l8 3v6c0 5-3.4 8.2-8 9.3C7.4 20.2 4 17 4 12V6z"/>',
    shieldCheck: '<path d="M12 3l8 3v6c0 5-3.4 8.2-8 9.3C7.4 20.2 4 17 4 12V6z"/><path d="M8.8 12.2l2.2 2.2 4.3-4.4"/>',
    check: '<path d="M5 12.5l4.5 4.5L19.5 7"/>',
    checkCircle: '<circle cx="12" cy="12" r="9"/><path d="M8 12.3l2.7 2.7L16 9.6"/>',
    x: '<path d="M6 6l12 12M18 6L6 18"/>',
    xCircle: '<circle cx="12" cy="12" r="9"/><path d="M9 9l6 6M15 9l-6 6"/>',
    alert: '<path d="M10.3 4.2L2.6 17.5A2 2 0 0 0 4.3 20.5h15.4a2 2 0 0 0 1.7-3L13.7 4.2a2 2 0 0 0-3.4 0z"/><path d="M12 9.5v4.5M12 17.2v.01"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.2 2"/>',
    tag: '<path d="M20.6 13.4l-7.2 7.2a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8z"/><circle cx="7.6" cy="7.6" r="1.4"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M20.5 20.5l-4.6-4.6"/>',
    send: '<path d="M21.5 2.5L10.8 13.2"/><path d="M21.5 2.5l-6.8 19-3.9-8.3-8.3-3.9z"/>',
    clipboard: '<rect x="5" y="4" width="14" height="17.5" rx="2"/><rect x="9" y="2.5" width="6" height="3.5" rx="1"/><path d="M8.5 11h7M8.5 15h4.5"/>',
    refresh: '<path d="M20 11.5A8 8 0 0 0 5.4 7.4M4 3.5v4.2h4.2"/><path d="M4 12.5a8 8 0 0 0 14.6 4.1M20 20.5v-4.2h-4.2"/>',
    play: '<path d="M7.5 4.8v14.4a.8.8 0 0 0 1.2.7l11.3-7.2a.8.8 0 0 0 0-1.4L8.7 4.1a.8.8 0 0 0-1.2.7z"/>',
    pause: '<rect x="6.5" y="4.5" width="3.5" height="15" rx="1"/><rect x="14" y="4.5" width="3.5" height="15" rx="1"/>',
    prev: '<path d="M15 18l-6-6 6-6"/>',
    next: '<path d="M9 18l6-6-6-6"/>',
    stepBack: '<path d="M18 18l-7-6 7-6z"/><path d="M6 6v12"/>',
    stepFwd: '<path d="M6 18l7-6-7-6z"/><path d="M18 6v12"/>',
    restart: '<path d="M3.5 12a8.5 8.5 0 1 0 2.6-6.1L3.5 8.5"/><path d="M3.5 3.5v5h5"/>',
    home: '<path d="M3.5 11L12 3.8l8.5 7.2"/><path d="M5.5 9.5V20h13V9.5"/><path d="M10 20v-5.5h4V20"/>',
    branch: '<circle cx="6" cy="5" r="2.2"/><circle cx="6" cy="19" r="2.2"/><circle cx="18" cy="7" r="2.2"/><path d="M6 7.2v9.6M18 9.2c0 4.5-6.5 3.2-11 7.8"/>',
    states: '<circle cx="5" cy="12" r="2.6"/><circle cx="19" cy="5.5" r="2.6"/><circle cx="19" cy="18.5" r="2.6"/><path d="M7.4 10.9l9.2-4.3M7.4 13.1l9.2 4.3"/>',
    timeline: '<path d="M3 12h18"/><circle cx="6" cy="12" r="2.3"/><circle cx="12" cy="12" r="2.3"/><circle cx="18" cy="12" r="2.3"/><path d="M6 5v2.5M12 16.5V19M18 5v2.5"/>',
    book: '<path d="M3.5 4.5h5.5a3 3 0 0 1 3 3V20a2.2 2.2 0 0 0-2.2-2.2H3.5z"/><path d="M20.5 4.5H15a3 3 0 0 0-3 3V20a2.2 2.2 0 0 1 2.2-2.2h6.3z"/>',
    listCheck: '<path d="M11 6h10M11 12h10M11 18h10"/><path d="M3 6l1.6 1.6L7.5 4.8M3 12l1.6 1.6 2.9-2.8"/><circle cx="5" cy="18" r="1.6"/>',
    fullscreen: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',
    menu: '<path d="M4 6.5h16M4 12h16M4 17.5h16"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.6v.01"/>',
    lock: '<rect x="4.5" y="10.5" width="15" height="10.5" rx="2"/><path d="M8 10.5V7a4 4 0 0 1 8 0v3.5"/>',
    eyeOff: '<path d="M3 3l18 18"/><path d="M10.6 5.6A9.6 9.6 0 0 1 12 5.5c5.5 0 9.5 6.5 9.5 6.5a17 17 0 0 1-3.2 3.8M6.5 6.9C4 8.6 2.5 12 2.5 12s4 6.5 9.5 6.5c1.6 0 3-.4 4.3-1.1"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/>',
    file: '<path d="M14 3H6.5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V8.5z"/><path d="M14 3v5.5h5.5M8.5 13h7M8.5 17h5"/>',
    inbox: '<path d="M3 13h5l1.8 2.8h4.4L16 13h5"/><path d="M5.6 5h12.8L21 13v5.5a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 18.5V13z"/>',
    flag: '<path d="M5 21.5V4"/><path d="M5 4.5h12.5l-2.5 4 2.5 4H5"/>',
    archive: '<rect x="3" y="4" width="18" height="5" rx="1.2"/><path d="M5 9v10.5a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9M10 13h4"/>',
    zap: '<path d="M13 2.5L4.5 13.5h6.5l-1 8 8.5-11h-6.5z"/>',
    server: '<rect x="3" y="4" width="18" height="7" rx="2"/><rect x="3" y="13" width="18" height="7" rx="2"/><path d="M7 7.5h.01M7 16.5h.01M11 7.5h6M11 16.5h6"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.2"/>',
    rocket: '<path d="M5 15c-1.2 1.2-2 5-2 5s3.8-.8 5-2"/><path d="M9.2 15.8L8.2 14.8C10 8.7 14.6 4 20.5 3.5 20 9.4 15.3 14 9.2 15.8z"/><circle cx="15" cy="9" r="1.6"/><path d="M8.6 11.2L5 11l2.5-3.5h4M12.8 15.4L13 19l3.5-2.5v-4"/>',
    beaker: '<path d="M9 3h6M10 3v6.2L4.4 19a1.3 1.3 0 0 0 1.1 2h13a1.3 1.3 0 0 0 1.1-2L14 9.2V3"/><path d="M7 15h10"/>',
    code: '<path d="M8.5 6.5L3 12l5.5 5.5M15.5 6.5L21 12l-5.5 5.5"/>',
    pen: '<path d="M4 20l1.2-4.6L16.6 4a2 2 0 0 1 2.8 0l.6.6a2 2 0 0 1 0 2.8L8.6 18.8z"/><path d="M14.5 6l3.5 3.5"/>',
    question: '<circle cx="12" cy="12" r="9"/><path d="M9.6 9.3a2.5 2.5 0 0 1 4.9.7c0 1.7-2.5 2.2-2.5 3.8M12 17.2v.01"/>',
    hand: '<path d="M8 13V5.5a1.5 1.5 0 0 1 3 0V12M11 11V4a1.5 1.5 0 0 1 3 0v7M14 11V5.5a1.5 1.5 0 0 1 3 0V14"/><path d="M8 13l-1.6-1.7a1.6 1.6 0 0 0-2.4 2.1L7.5 18a6 6 0 0 0 4.8 2.5h.7a5 5 0 0 0 5-5V14"/>',
    pauseCircle: '<circle cx="12" cy="12" r="9"/><path d="M10 9v6M14 9v6"/>',
    layers: '<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',
    link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
    wifiOff: '<path d="M3 3l18 18"/><path d="M8.5 16.5a5 5 0 0 1 7 0M5 13a10 10 0 0 1 5-2.7M14.5 10.4A10 10 0 0 1 19 13M2 9.5a15 15 0 0 1 4.6-2.8M11 6a15 15 0 0 1 11 3.5"/><path d="M12 20h.01"/>',
    receipt: '<path d="M5 3h14v18l-2.3-1.5L14.3 21 12 19.5 9.7 21l-2.4-1.5L5 21z"/><path d="M8.5 8h7M8.5 12h7M8.5 16h4"/>',
    megaphone: '<path d="M3.5 10v4a1 1 0 0 0 1 1H7l7 4.5v-15L7 9H4.5a1 1 0 0 0-1 1z"/><path d="M17.5 9a4 4 0 0 1 0 6M7.5 15l1.2 5"/>',
    keyboard: '<rect x="2.5" y="6" width="19" height="12" rx="2"/><path d="M6.5 10h.01M10 10h.01M14 10h.01M17.5 10h.01M7.5 14h9"/>',
    filter: '<path d="M3.5 5h17l-6.5 8v6l-4 1.5V13z"/>',
    arrowRight: '<path d="M4 12h16M14 6l6 6-6 6"/>',
    circle: '<circle cx="12" cy="12" r="8"/>',
    dot: '<circle cx="12" cy="12" r="3.5"/>'
  };

  function svg(name, size, extraClass) {
    var body = P[name] || P.circle;
    var s = size || 20;
    return '<svg class="ico' + (extraClass ? ' ' + extraClass : '') + '" width="' + s + '" height="' + s +
      '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      body + '</svg>';
  }

  /* Devuelve un <g> para insertar dentro de otro SVG (diagramas). */
  function group(name, x, y, size) {
    var s = (size || 24) / 24;
    return '<g class="node-ico" transform="translate(' + x + ',' + y + ') scale(' + s + ')" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' +
      (P[name] || P.circle) + '</g>';
  }

  function hydrate(root) {
    var els = (root || document).querySelectorAll('i[data-icon]');
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      var size = parseInt(el.getAttribute('data-size'), 10) || 18;
      var tmp = document.createElement('span');
      tmp.innerHTML = svg(el.getAttribute('data-icon'), size, el.className);
      el.parentNode.replaceChild(tmp.firstChild, el);
    }
  }

  window.App = window.App || {};
  window.App.icons = { svg: svg, group: group, hydrate: hydrate, paths: P };
})();

