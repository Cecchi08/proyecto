import React, { useState } from 'react';
import { STAGES } from '../../data/projectData';
import { Icon } from '../UI/Icon';

export function ProjectTimeline() {
  const [activeIdx, setActiveIdx] = useState(0);
  const stage = STAGES[activeIdx];
  const fillPct = (activeIdx / (STAGES.length - 1)) * 84;

  return (
    <>
      <div className="timeline" role="tablist" aria-label="Etapas del proyecto">
        <div className="timeline-fill" style={{ width: `${fillPct}%` }} aria-hidden="true" />
        {STAGES.map((st, idx) => {
          const isActive = idx === activeIdx;
          const isDone = idx < activeIdx;
          return (
            <button
              key={st.n}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={`stage${isActive ? ' active' : ''}${isDone ? ' done' : ''}`}
              onClick={() => setActiveIdx(idx)}
            >
              <span className="stage-dot">
                <Icon name={st.icon} size={24} />
              </span>
              <span className="stage-n">Etapa {st.n}</span>
              <span className="stage-t">{st.title}</span>
            </button>
          );
        })}
      </div>

      <div key={stage.n} className="card stage-detail detail-anim" aria-live="polite">
        <div>
          <div className="sg-head">
            <div className="sg-ico">
              <Icon name={stage.icon} size={24} />
            </div>
            <div>
              <div className="mini-label">Etapa {stage.n} de {STAGES.length}</div>
              <h3>{stage.title}</h3>
            </div>
          </div>

          <p className="sg-desc">{stage.desc}</p>

          <div className="sg-goal">
            <div className="mini-label">Objetivo principal</div>
            <p>{stage.goal}</p>
          </div>

          <div className="sg-nav">
            <button
              type="button"
              className="btn"
              disabled={activeIdx === 0}
              onClick={() => setActiveIdx((i) => Math.max(0, i - 1))}
            >
              <Icon name="prev" /><span>Etapa anterior</span>
            </button>
            <button
              type="button"
              className="btn btn-primary"
              disabled={activeIdx === STAGES.length - 1}
              onClick={() => setActiveIdx((i) => Math.min(STAGES.length - 1, i + 1))}
            >
              <span>Siguiente etapa</span><Icon name="next" />
            </button>
          </div>
        </div>

        <div>
          <div className="mini-label">Actividades previstas</div>
          <ul className="sg-tasks">
            {stage.tasks.map((task, idx) => (
              <li key={idx}>
                <Icon name="checkCircle" size={16} />
                <span>{task}</span>
              </li>
            ))}
          </ul>

          <div className="sg-result">
            <Icon name="flag" size={18} />
            <div>
              <strong>Resultado esperado:</strong> {stage.result}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

