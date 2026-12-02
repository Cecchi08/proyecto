import React from 'react';
import { STATES, TRANSITIONS } from '../../data/projectData';
import { Icon } from '../UI/Icon';

export function StateDetailPanel({
  selectedState,
  selectedTransition,
  activePath,
  pathStep,
  onSelectState,
  onSelectTransition
}) {
  const focusStateId = activePath ? activePath.path[pathStep] : selectedState;
  const st = focusStateId ? STATES[focusStateId] : null;
  const transObj = selectedTransition ? TRANSITIONS.find((t) => t.id === selectedTransition) : null;

  if (!st && !transObj) {
    return (
      <div className="card state-detail" aria-live="polite">
        <div className="sd-empty">
          <Icon name="states" size={30} />
          <h3 style={{ marginTop: 10 }}>Explorá los estados</h3>
          <p style={{ marginTop: 6 }}>Hacé clic en cualquier estado o flecha del diagrama, o elegí un recorrido arriba para verlo en acción.</p>
        </div>
      </div>
    );
  }

  const outgoing = focusStateId ? TRANSITIONS.filter((t) => t.from === focusStateId) : [];
  const incoming = focusStateId ? TRANSITIONS.filter((t) => t.to === focusStateId) : [];

  return (
    <div className={`card state-detail${st ? ` c-${st.color}` : ''}`} aria-live="polite">
      {activePath && (
        <div style={{ marginBottom: 14, paddingBottom: 12, borderBottom: '1px solid var(--border)' }}>
          <div className="mini-label">Recorrido: {activePath.label}</div>
          <div className="path-progress">
            {activePath.path.map((sid, idx) => (
              <span
                key={`${sid}-${idx}`}
                className={idx === pathStep ? 'on' : idx < pathStep ? 'done' : ''}
              >
                {STATES[sid]?.label}
              </span>
            ))}
          </div>
        </div>
      )}

      {st && (
        <div key={focusStateId} className="detail-anim">
          <div className="sd-head">
            <div className="sd-ico">
              <Icon name={st.icon} size={22} />
            </div>
            <div>
              <h3>{st.label}</h3>
              <div className="sd-code">{focusStateId}</div>
            </div>
          </div>

          <div className="sd-block">
            <div className="mini-label">Qué significa</div>
            <p>{st.meaning}</p>
          </div>

          <div className="sd-block">
            <div className="mini-label">Cuándo se ingresa</div>
            <p>{st.enters}</p>
          </div>

          <div className="sd-block">
            <div className="mini-label">Errores o casos especiales</div>
            <div className="sd-error">
              <Icon name="alert" size={16} />
              <span>{st.errors}</span>
            </div>
          </div>

          {outgoing.length > 0 && (
            <div className="sd-block">
              <div className="mini-label">Puede pasar a</div>
              <ul className="sd-trans">
                {outgoing.map((t, idx) => (
                  <li key={t.id}>
                    <button
                      type="button"
                      className={selectedTransition === t.id ? 'sel' : ''}
                      onClick={() => onSelectTransition(t.id)}
                    >
                      <span className="tn">{idx + 1}</span>
                      <span>
                        <span className="tt">→ {STATES[t.to].label}</span>
                        <span className="tc">{t.cond}</span>
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {incoming.length > 0 && (
            <div className="sd-block">
              <div className="mini-label">Llega desde</div>
              <ul className="sd-trans in">
                {incoming.map((t) => (
                  <li key={t.id}>
                    <button
                      type="button"
                      className={selectedTransition === t.id ? 'sel' : ''}
                      onClick={() => onSelectState(t.from)}
                    >
                      <span className="tn">←</span>
                      <span>
                        <span className="tt">{STATES[t.from].label}</span>
                        <span className="tc">{t.cond}</span>
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

