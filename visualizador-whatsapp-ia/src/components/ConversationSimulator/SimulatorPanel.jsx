import React from 'react';
import { SIM_NODES, STATES } from '../../data/projectData';
import { Icon } from '../UI/Icon';
import { TechBlock } from '../UI/TechBlock';

function ResultIcon({ status }) {
  if (status === 'ok') return <Icon name="checkCircle" size={16} className="r-ok" />;
  if (status === 'warn') return <Icon name="alert" size={16} className="r-warn" />;
  return <Icon name="xCircle" size={16} className="r-fail" />;
}

export function SimulatorPanel({ scenario, stepIndex, onJumpToStep }) {
  const total = scenario.steps.length;
  const currentStep = stepIndex >= 0 ? scenario.steps[stepIndex] : null;
  const stateInfo = currentStep ? STATES[currentStep.state] : null;
  const nodeInfo = currentStep ? SIM_NODES.find((n) => n.id === currentStep.node) : null;
  const pct = total > 0 && stepIndex >= 0 ? ((stepIndex + 1) / total) * 100 : 0;

  return (
    <div className="card sim-panel">
      <div className="sim-status">
        <div>
          <div className="mini-label">Estado de la conversación</div>
          <div
            key={currentStep ? currentStep.state : 'idle'}
            className={`state-pill${stateInfo ? ` c-${stateInfo.color} changed` : ''}`}
          >
            {stateInfo ? (
              <>
                <Icon name={stateInfo.icon} size={15} /> {currentStep.state}
              </>
            ) : (
              'SIN INICIAR'
            )}
          </div>
        </div>

        <div className="sim-stepcount">
          <div className="mini-label">Progreso</div>
          <div>Paso {stepIndex + 1} de {total}</div>
        </div>
      </div>

      <div className="bar" aria-hidden="true">
        <div className="bar-fill" style={{ width: `${pct}%` }} />
      </div>

      <div className="sim-explain" aria-live="polite">
        {!currentStep ? (
          <div className="se-intro">
            <Icon name="play" size={28} />
            <h3>Escenario {scenario.id}: {scenario.title}</h3>
            <p>{scenario.summary}</p>
          </div>
        ) : (
          <div key={`${scenario.id}-${stepIndex}`} className="detail-anim">
            {nodeInfo && (
              <div className={`se-node c-${nodeInfo.color}`}>
                <Icon name={nodeInfo.icon} size={14} /> {nodeInfo.label}
              </div>
            )}
            <h3>{currentStep.title}</h3>
            <p>{currentStep.text}</p>

            {currentStep.ia && (
              <div className="se-section">
                <div className="mini-label">Interpretación de la IA</div>
                <div className="ia-grid">
                  <div className="ia-cell"><div className="mini-label">Intención</div><strong>{currentStep.ia.intent}</strong></div>
                  <div className="ia-cell"><div className="mini-label">Urgencia</div><strong>{currentStep.ia.urgency}</strong></div>
                  <div className="ia-cell"><div className="mini-label">Sensible</div><strong>{currentStep.ia.sensitive}</strong></div>
                  <div className="ia-cell"><div className="mini-label">Confianza</div><strong>{currentStep.ia.confidence}</strong></div>
                </div>
              </div>
            )}

            {currentStep.facts && (
              <div className="se-section">
                <div className="mini-label">Información recuperada</div>
                <div className="facts">
                  {currentStep.facts.map(([k, v], i) => (
                    <div key={i} className="fact"><span>{k}</span><strong>{v}</strong></div>
                  ))}
                </div>
              </div>
            )}

            {currentStep.sources && (
              <div className="se-section">
                <div className="mini-label">Fuentes consultadas</div>
                {currentStep.sources.map(([label, st], i) => (
                  <div key={i} className={`check-row${st !== 'ok' ? ' fail' : ''}`}>
                    <ResultIcon status={st} />
                    <span>{label} — <strong>{st === 'ok' ? 'Disponible' : 'No disponible'}</strong></span>
                  </div>
                ))}
              </div>
            )}

            {currentStep.checks && (
              <div className="se-section">
                <div className="mini-label">Controles de seguridad</div>
                {currentStep.checks.map(([label, st], i) => (
                  <div key={i} className={`check-row${st === 'fail' ? ' fail' : st === 'warn' ? ' warn' : ''}`}>
                    <ResultIcon status={st} />
                    <span>{label}</span>
                  </div>
                ))}
              </div>
            )}

            {currentStep.decision && (
              <div className="se-section">
                <div className={`decision-box ${currentStep.decision.type}`}>
                  <Icon
                    name={
                      currentStep.decision.type === 'auto' ? 'checkCircle'
                        : currentStep.decision.type === 'clarify' ? 'question'
                          : 'headset'
                    }
                    size={20}
                  />
                  <span>{currentStep.decision.text}</span>
                </div>
              </div>
            )}

            {currentStep.handoff && (
              <div className="se-section">
                <div className="handoff">
                  <div className="handoff-title">
                    <Icon name="clipboard" size={14} /> Resumen para el operador
                  </div>
                  {currentStep.handoff.map(([k, v], i) => (
                    <div key={i} className="fact"><span>{k}</span><strong>{v}</strong></div>
                  ))}
                </div>
              </div>
            )}

            {currentStep.note && (
              <div className="note-assume">
                <Icon name="alert" size={16} />
                <span>{currentStep.note}</span>
              </div>
            )}

            <TechBlock>{currentStep.tech}</TechBlock>
          </div>
        )}
      </div>

      <div className="sim-log">
        <div className="mini-label">Bitácora de pasos</div>
        <ol>
          {stepIndex < 0 ? (
            <li className="log-empty">Todavía no se ejecutó ningún paso.</li>
          ) : (
            scenario.steps.slice(0, stepIndex + 1).map((st, idx) => (
              <li
                key={idx}
                className={idx === stepIndex ? 'current' : ''}
                onClick={() => onJumpToStep(idx)}
              >
                <span className="log-n">{idx + 1}</span>
                <span>{st.title}</span>
              </li>
            ))
          )}
        </ol>
      </div>
    </div>
  );
}

