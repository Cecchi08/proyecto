import React from 'react';
import { STATES, TRANSITIONS } from '../../data/projectData';
import { SvgIcon } from '../UI/Icon';

export function StateDiagram({
  selectedState,
  selectedTransition,
  activePath,
  pathStep,
  onSelectState,
  onSelectTransition
}) {
  const isAnimatingPath = Boolean(activePath);
  const currentPathState = isAnimatingPath ? activePath.path[pathStep] : null;
  const trailStates = isAnimatingPath ? new Set(activePath.path.slice(0, pathStep + 1)) : new Set();

  const trailEdgeKeys = new Set();
  if (isAnimatingPath) {
    for (let i = 0; i < pathStep; i++) {
      trailEdgeKeys.add(`${activePath.path[i]}->${activePath.path[i + 1]}`);
    }
  }

  const outgoing = selectedState && !isAnimatingPath
    ? TRANSITIONS.filter((t) => t.from === selectedState)
    : [];
  const incoming = selectedState && !isAnimatingPath
    ? TRANSITIONS.filter((t) => t.to === selectedState)
    : [];
  const relatedStates = new Set();
  if (selectedState && !isAnimatingPath) {
    relatedStates.add(selectedState);
    outgoing.forEach((t) => relatedStates.add(t.to));
    incoming.forEach((t) => relatedStates.add(t.from));
  }

  const handleStateKey = (e, id) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onSelectState(id);
    }
  };

  return (
    <div className="card diagram-card">
      <svg className="diagram" viewBox="0 0 1200 540" role="img" aria-label="Diagrama de estados">
        <defs>
          <marker id="st-def" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M0,1 L9,5 L0,9 z" fill="#cbd5e1" />
          </marker>
          <marker id="st-out" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M0,1 L9,5 L0,9 z" fill="#2f54d8" />
          </marker>
          <marker id="st-in" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M0,1 L9,5 L0,9 z" fill="#94a3b8" />
          </marker>
          <marker id="st-sel" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M0,1 L9,5 L0,9 z" fill="#e0475e" />
          </marker>
        </defs>

        {/* Transiciones */}
        {TRANSITIONS.map((t) => {
          const isSel = selectedTransition === t.id;
          const isTrail = trailEdgeKeys.has(`${t.from}->${t.to}`);
          const isOut = !isAnimatingPath && selectedState === t.from;
          const isIn = !isAnimatingPath && selectedState === t.to;
          const isDimmed = isAnimatingPath
            ? !isTrail
            : Boolean(selectedState) && !isOut && !isIn && !isSel;

          const cls = `sedge${isSel ? ' sel' : isTrail ? ' trail' : isOut ? ' out' : isIn ? ' in' : ''}${isDimmed ? ' dimmed' : ''}`;
          const marker = isSel ? 'url(#st-sel)' : (isTrail || isOut) ? 'url(#st-out)' : isIn ? 'url(#st-in)' : 'url(#st-def)';

          return (
            <g key={t.id}>
              <path className={cls} d={t.d} markerEnd={marker} />
              <path
                className="sedge-hit"
                d={t.d}
                onClick={() => onSelectTransition(t.id)}
              />
              {t.lx && (
                <text
                  x={t.lx}
                  y={t.ly}
                  textAnchor={t.anchor || 'middle'}
                  style={{
                    font: '600 11px var(--font)',
                    fill: isSel ? '#e0475e' : (isOut || isTrail) ? 'var(--primary)' : 'var(--muted)',
                    opacity: isDimmed ? 0.25 : 1,
                    cursor: 'pointer'
                  }}
                  onClick={() => onSelectTransition(t.id)}
                >
                  {t.id === 't5' ? 'Cliente vuelve a escribir'
                    : t.id === 't6' ? 'Reclamo / delicado'
                      : t.id === 't8' ? 'Error técnico'
                        : t.id === 't11' ? 'Confirmado / timeout'
                          : t.id === 't13' ? 'Nuevo mensaje → nueva conversación'
                            : ''}
                </text>
              )}
            </g>
          );
        })}

        {/* Nodos de estado */}
        {Object.entries(STATES).map(([id, st]) => {
          const isActive = !isAnimatingPath && selectedState === id;
          const isRelated = !isAnimatingPath && Boolean(selectedState) && relatedStates.has(id) && !isActive;
          const isCurrent = isAnimatingPath && currentPathState === id;
          const isTrail = isAnimatingPath && trailStates.has(id) && !isCurrent;
          const isDimmed = isAnimatingPath
            ? !trailStates.has(id)
            : Boolean(selectedState) && !relatedStates.has(id);

          const cls = `snode c-${st.color}${isActive ? ' active' : ''}${isRelated ? ' related' : ''}${isCurrent ? ' current' : ''}${isTrail ? ' trail' : ''}${isDimmed ? ' dimmed' : ''}`;
          const rx = st.x - 95;
          const ry = st.y - 32;

          return (
            <g
              key={id}
              className={cls}
              tabIndex={0}
              role="button"
              aria-label={`Estado ${st.label}`}
              aria-pressed={isActive || isCurrent}
              onClick={() => onSelectState(id)}
              onKeyDown={(e) => handleStateKey(e, id)}
            >
              <rect className="sn-pulse" x={rx} y={ry} width="190" height="64" rx="12" />
              <rect className="sn-bg" x={rx} y={ry} width="190" height="64" rx="12" />
              <rect className="sn-bar" x={rx} y={ry} width="6" height="64" rx="3" />
              <SvgIcon name={st.icon} x={rx + 16} y={ry + 21} size={20} />
              <text className="sn-label" x={rx + 44} y={ry + 28}>{st.label}</text>
              <text className="sn-code" x={rx + 44} y={ry + 46}>{id}</text>
            </g>
          );
        })}

        {/* Badges numerados en transiciones salientes del estado seleccionado */}
        {outgoing.map((t, idx) => {
          const from = STATES[t.from];
          const to = STATES[t.to];
          const bx = t.lx || (from.x + to.x) / 2;
          const by = t.ly ? t.ly - 16 : (from.y + to.y) / 2;
          const isSel = selectedTransition === t.id;
          return (
            <g
              key={`b-${t.id}`}
              className={`sbadge${isSel ? ' sel' : ''}`}
              onClick={() => onSelectTransition(t.id)}
            >
              <circle cx={bx} cy={by} r="11" />
              <text x={bx} y={by}>{idx + 1}</text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

