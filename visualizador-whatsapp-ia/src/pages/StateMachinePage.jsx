import React, { useState, useEffect } from 'react';
import { STATE_PATHS, STATE_SPECIAL_CASES, TRANSITIONS } from '../data/projectData';
import { Icon } from '../components/UI/Icon';
import { StateDiagram } from '../components/StateMachine/StateDiagram';
import { StateDetailPanel } from '../components/StateMachine/StateDetailPanel';

export function StateMachinePage() {
  const [selectedState, setSelectedState] = useState('RECIBIDO');
  const [selectedTransition, setSelectedTransition] = useState(null);
  const [activePathId, setActivePathId] = useState(null);
  const [pathStep, setPathStep] = useState(0);

  const activePath = activePathId
    ? STATE_PATHS.find((p) => p.id === activePathId) || null
    : null;

  useEffect(() => {
    if (!activePath) return undefined;
    if (pathStep >= activePath.path.length - 1) return undefined;
    const timer = setTimeout(() => {
      setPathStep((s) => s + 1);
    }, 1150);
    return () => clearTimeout(timer);
  }, [activePath, pathStep]);

  const handleSelectState = (stateId) => {
    setActivePathId(null);
    setSelectedTransition(null);
    setSelectedState(stateId);
  };

  const handleSelectTransition = (transId) => {
    const t = TRANSITIONS.find((x) => x.id === transId);
    setActivePathId(null);
    setSelectedTransition(transId);
    if (t) setSelectedState(t.from);
  };

  const handleStartPath = (pathId) => {
    setSelectedTransition(null);
    setActivePathId(pathId);
    setPathStep(0);
  };

  const handleClear = () => {
    setActivePathId(null);
    setPathStep(0);
    setSelectedTransition(null);
    setSelectedState(null);
  };

  return (
    <section className="section" aria-labelledby="t-est">
      <header className="section-head">
        <span className="kicker">Sección 4</span>
        <h2 id="t-est">Estados de cada conversación</h2>
        <p>Cada conversación pasa por etapas. El sistema siempre sabe en cuál está y a cuáles puede pasar. Hacé clic en un estado para ver sus caminos.</p>
      </header>

      <div className="callout callout-warn">
        <Icon name="info" size={20} />
        <div>
          <strong>Importante:</strong> estos son estados de la <em>conversación</em>, no del cliente.
          Un mismo cliente puede tener hoy una conversación «Resuelta» y mañana una nueva «Recibida».
          No describen la situación de su cuenta ni de su servicio.
        </div>
      </div>

      <div className="toolbar">
        <div className="toolbar-group">
          <span className="toolbar-label">Ver un recorrido:</span>
          <div className="chip-row">
            {STATE_PATHS.map((p) => (
              <button
                key={p.id}
                type="button"
                className={`chip${activePathId === p.id ? ' active' : ''}`}
                onClick={() => handleStartPath(p.id)}
              >
                <Icon name="play" size={13} /> {p.label}
              </button>
            ))}
          </div>
        </div>
        <div className="btn-group">
          <button type="button" className="btn btn-ghost" title="Detener y limpiar" onClick={handleClear}>
            <Icon name="restart" /><span>Limpiar</span>
          </button>
        </div>
      </div>

      <div className="states-layout">
        <StateDiagram
          selectedState={selectedState}
          selectedTransition={selectedTransition}
          activePath={activePath}
          pathStep={pathStep}
          onSelectState={handleSelectState}
          onSelectTransition={handleSelectTransition}
        />

        <StateDetailPanel
          selectedState={selectedState}
          selectedTransition={selectedTransition}
          activePath={activePath}
          pathStep={pathStep}
          onSelectState={handleSelectState}
          onSelectTransition={handleSelectTransition}
        />
      </div>

      <div className="block">
        <div className="block-head">
          <h2>Situaciones especiales</h2>
        </div>
        <div className="special-grid">
          {STATE_SPECIAL_CASES.map((item, idx) => (
            <div key={idx} className="special">
              <div className="sp-ico">
                <Icon name={item.icon} size={20} />
              </div>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

