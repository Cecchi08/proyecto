import React, { useState } from 'react';
import { COMPONENTS } from '../../data/projectData';
import { Icon, SvgIcon } from '../UI/Icon';
import { Badge } from '../UI/Badge';
import { TechBlock } from '../UI/TechBlock';

const POS = {
  cliente:  { x: 90,  y: 180, sub: 'Escribe por WhatsApp' },
  whatsapp: { x: 290, y: 180, sub: 'Canal de mensajes' },
  n8n:      { x: 500, y: 180, sub: 'Coordina los pasos' },
  ia:       { x: 720, y: 70,  sub: 'Interpreta y redacta' },
  db:       { x: 720, y: 290, sub: 'Memoria y registro' },
  operador: { x: 910, y: 180, sub: 'Casos complejos' }
};

const LINKS = [
  { id: 'ovl-1', a: 'cliente', b: 'whatsapp', d: 'M165,180 H215', label: 'mensaje', lx: 190, ly: 168 },
  { id: 'ovl-2', a: 'whatsapp', b: 'n8n', d: 'M365,180 H425', label: 'aviso', lx: 395, ly: 168 },
  { id: 'ovl-3', a: 'n8n', b: 'ia', d: 'M575,160 C612,160 608,70 645,70', label: 'interpreta', lx: 640, ly: 128 },
  { id: 'ovl-4', a: 'n8n', b: 'db', d: 'M575,200 C612,200 608,290 645,290', label: 'recuerda', lx: 640, ly: 240 },
  { id: 'ovl-5', a: 'n8n', b: 'operador', d: 'M575,180 H835', label: 'deriva', lx: 760, ly: 170 }
];

export function OverviewDiagram() {
  const [selectedId, setSelectedId] = useState('cliente');
  const selected = COMPONENTS.find((c) => c.id === selectedId) || COMPONENTS[0];

  const handleKeyDown = (e, id) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      setSelectedId(id);
    }
  };

  return (
    <div className="overview-grid">
      <div className="card diagram-card">
        <svg className="diagram" viewBox="0 0 1000 360" role="img" aria-label="Diagrama de componentes">
          {LINKS.map((l, i) => {
            const hl = l.a === selectedId || l.b === selectedId;
            return (
              <g key={l.id}>
                <path id={l.id} className={`ov-link${hl ? ' hl' : ''}`} d={l.d} />
                <text
                  x={l.lx}
                  y={l.ly}
                  textAnchor="middle"
                  style={{ font: '600 11px var(--font)', fill: 'var(--muted)' }}
                >
                  {l.label}
                </text>
                <circle r="5" className="ov-dot">
                  <animateMotion dur="2.6s" begin={`${i * 0.35}s`} repeatCount="indefinite">
                    <mpath href={`#${l.id}`} />
                  </animateMotion>
                </circle>
                {i !== 1 && (
                  <circle r="4" className="ov-dot-alt" opacity=".85">
                    <animateMotion
                      dur="2.6s"
                      begin={`${1.3 + i * 0.35}s`}
                      repeatCount="indefinite"
                      keyPoints="1;0"
                      keyTimes="0;1"
                      calcMode="linear"
                    >
                      <mpath href={`#${l.id}`} />
                    </animateMotion>
                  </circle>
                )}
              </g>
            );
          })}

          {COMPONENTS.map((c) => {
            const p = POS[c.id];
            const isActive = c.id === selectedId;
            return (
              <g
                key={c.id}
                className={`ov-node c-${c.color}${isActive ? ' active' : ''}`}
                tabIndex={0}
                role="button"
                aria-label={c.name}
                aria-pressed={isActive}
                onClick={() => setSelectedId(c.id)}
                onKeyDown={(e) => handleKeyDown(e, c.id)}
              >
                <rect className="ov-bg" x={p.x - 75} y={p.y - 50} width="150" height="100" rx="16" />
                <circle className="ov-ring" cx={p.x} cy={p.y - 16} r="21" />
                <SvgIcon name={c.icon} x={p.x - 12} y={p.y - 28} size={24} />
                <text x={p.x} y={p.y + 25}>{c.name.replace(' (coordinador)', '')}</text>
                <text className="ov-sub" x={p.x} y={p.y + 41}>{p.sub}</text>
              </g>
            );
          })}
        </svg>
      </div>

      <div className={`card component-detail c-${selected.color}`} aria-live="polite">
        <div key={selected.id} className="detail-anim" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div className="cd-head">
            <div className="cd-ico">
              <Icon name={selected.icon} size={24} />
            </div>
            <div>
              <h3>{selected.name}</h3>
              <Badge status={selected.status} />
            </div>
          </div>

          <p className="cd-role">{selected.role}</p>

          <div className="cd-example">
            <b>Ejemplo:</b> {selected.example}
          </div>

          {selected.statusNote && (
            <p className="cd-note">
              <Icon name="info" size={14} /> {selected.statusNote}
            </p>
          )}

          <TechBlock>{selected.tech}</TechBlock>
        </div>

        <div className="cd-nav">
          {COMPONENTS.map((c) => (
            <button
              key={c.id}
              type="button"
              className={`c-${c.color}${c.id === selectedId ? ' active' : ''}`}
              title={c.name}
              aria-label={c.name}
              onClick={() => setSelectedId(c.id)}
            >
              <Icon name={c.icon} size={17} />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

