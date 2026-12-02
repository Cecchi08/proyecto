/* ==========================================================================
   Sección 1 · Visión general: diagrama de componentes
   ========================================================================== */
(function () {
  'use strict';
  var App = window.App;

  var POS = {
    cliente:  { x: 90,  y: 180, sub: 'Escribe por WhatsApp' },
    whatsapp: { x: 290, y: 180, sub: 'Canal de mensajes' },
    n8n:      { x: 500, y: 180, sub: 'Coordina los pasos' },
    ia:       { x: 720, y: 70,  sub: 'Interpreta y redacta' },
    db:       { x: 720, y: 290, sub: 'Memoria y registro' },
    operador: { x: 910, y: 180, sub: 'Casos complejos' }
  };
  var LINKS = [
    { id: 'ovl-1', a: 'cliente', b: 'whatsapp', d: 'M165,180 H215', label: 'mensaje', lx: 190, ly: 168 },
    { id: 'ovl-2', a: 'whatsapp', b: 'n8n', d: 'M365,180 H425', label: 'aviso', lx: 395, ly: 168 },
    { id: 'ovl-3', a: 'n8n', b: 'ia', d: 'M575,160 C612,160 608,70 645,70', label: 'interpreta', lx: 640, ly: 128 },
    { id: 'ovl-4', a: 'n8n', b: 'db', d: 'M575,200 C612,200 608,290 645,290', label: 'recuerda', lx: 640, ly: 240 },
    { id: 'ovl-5', a: 'n8n', b: 'operador', d: 'M575,180 H835', label: 'deriva', lx: 760, ly: 170 }
  ];

  var selected = 'cliente';

  function render() {
    var svg = document.getElementById('overviewSvg');
    var D = App.data, I = App.icons, esc = App.ui.esc;
    var h = '';
    LINKS.forEach(function (l, i) {
      h += '<path id="' + l.id + '" class="ov-link" data-a="' + l.a + '" data-b="' + l.b + '" d="' + l.d + '"/>';
      h += '<text x="' + l.lx + '" y="' + l.ly + '" text-anchor="middle" style="font: 600 11px var(--font); fill: var(--muted)">' + esc(l.label) + '</text>';
      // Punto de ida y (en algunos) punto de vuelta: representan mensajes en movimiento
      h += '<circle r="5" class="ov-dot"><animateMotion dur="2.6s" begin="' + (i * 0.35) + 's" repeatCount="indefinite"><mpath href="#' + l.id + '"/></animateMotion></circle>';
      if (i !== 1) {
        h += '<circle r="4" class="ov-dot-alt" opacity=".85"><animateMotion dur="2.6s" begin="' + (1.3 + i * 0.35) + 's" repeatCount="indefinite" keyPoints="1;0" keyTimes="0;1" calcMode="linear"><mpath href="#' + l.id + '"/></animateMotion></circle>';
      }
    });
    D.components.forEach(function (c) {
      var p = POS[c.id];
      h += '<g class="ov-node c-' + c.color + '" data-id="' + c.id + '" tabindex="0" role="button" aria-label="' + esc(c.name) + '">' +
        '<rect class="ov-bg" x="' + (p.x - 75) + '" y="' + (p.y - 50) + '" width="150" height="100" rx="16"/>' +
        '<circle class="ov-ring" cx="' + p.x + '" cy="' + (p.y - 16) + '" r="21"/>' +
        I.group(c.icon, p.x - 12, p.y - 28, 24) +
        '<text x="' + p.x + '" y="' + (p.y + 25) + '">' + esc(c.name.replace(' (coordinador)', '')) + '</text>' +
        '<text class="ov-sub" x="' + p.x + '" y="' + (p.y + 41) + '">' + esc(p.sub) + '</text>' +
        '</g>';
    });
    svg.innerHTML = h;

    svg.querySelectorAll('.ov-node').forEach(function (n) {
      n.addEventListener('click', function () { select(n.getAttribute('data-id')); });
      n.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); select(n.getAttribute('data-id')); }
      });
    });
    select(selected);
  }

  function select(id) {
    selected = id;
    var D = App.data, I = App.icons, esc = App.ui.esc;
    var c = D.components.filter(function (x) { return x.id === id; })[0];
    var svg = document.getElementById('overviewSvg');
    svg.querySelectorAll('.ov-node').forEach(function (n) { n.classList.toggle('active', n.getAttribute('data-id') === id); });
    svg.querySelectorAll('.ov-link').forEach(function (l) {
      l.classList.toggle('hl', l.getAttribute('data-a') === id || l.getAttribute('data-b') === id);
    });

    var nav = D.components.map(function (x) {
      return '<button class="c-' + x.color + (x.id === id ? ' active' : '') + '" data-id="' + x.id + '" title="' + esc(x.name) + '">' + I.svg(x.icon, 17) + '</button>';
    }).join('');

    var box = document.getElementById('componentDetail');
    box.className = 'card component-detail c-' + c.color;
    box.innerHTML =
      '<div class="detail-anim" style="display:flex;flex-direction:column;gap:12px">' +
        '<div class="cd-head"><div class="cd-ico">' + I.svg(c.icon, 24) + '</div>' +
        '<div><h3>' + esc(c.name) + '</h3>' + App.ui.badge(c.status) + '</div></div>' +
        '<p class="cd-role">' + esc(c.role) + '</p>' +
        '<div class="cd-example"><b>Ejemplo:</b> ' + esc(c.example) + '</div>' +
        (c.statusNote ? '<p class="cd-note">' + I.svg('info', 14) + ' ' + esc(c.statusNote) + '</p>' : '') +
        App.ui.techBlock(c.tech) +
      '</div>' +
      '<div class="cd-nav">' + nav + '</div>';
    box.querySelectorAll('.cd-nav button').forEach(function (b) {
      b.addEventListener('click', function () { select(b.getAttribute('data-id')); });
    });
  }

  App.modules.overview = { init: render };
})();

