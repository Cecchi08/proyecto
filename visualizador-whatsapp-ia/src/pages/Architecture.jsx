import React, { useState, useEffect, useCallback } from 'react';
import { FLOW_NODES, FLOW_SEQUENCES } from '../data/projectData';
import { Icon } from '../components/UI/Icon';
import { FlowDiagram } from '../components/FlowDiagram/FlowDiagram';
import { FlowDetailPanel } from '../components/FlowDiagram/FlowDetailPanel';

export function Architecture() {
  const [branch, setBranch] = useState('auto');
  const [stepIndex, setStepIndex] = useState(0);
  const [prevStepId, setPrevStepId] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const sequence = FLOW_SEQUENCES[branch];
  const currentId = sequence[stepIndex];

  const goToIndex = useCallback((nextIndex, nextSeq = sequence) => {
    setPrevStepId(nextSeq[stepIndex] || null);
    setStepIndex(nextIndex);
  }, [sequence, stepIndex]);

  const handleSelectNode = useCallback((nodeId) => {
    setIsPlaying(false);
    if (nodeId === 'auto' || nodeId === 'human') {
      const nextSeq = FLOW_SEQUENCES[nodeId];
      setBranch(nodeId);
      setPrevStepId(currentId);
      setStepIndex(nextSeq.indexOf(nodeId));
      return;
    }
    const idx = sequence.indexOf(nodeId);
    if (idx !== -1) {
      setPrevStepId(currentId);
      setStepIndex(idx);
    }
  }, [currentId, sequence]);

  const handleChangeBranch = (nextBranch) => {
    if (nextBranch === branch) return;
    setBranch(nextBranch);
    setPrevStepId(null);
    // Si estaba parado en 8A o 8B, salta al equivalente en la otra rama
    if (currentId === 'auto' || currentId === 'human') {
      setStepIndex(FLOW_SEQUENCES[nextBranch].indexOf(nextBranch));
    }
  };

  const handlePrev = () => {
    setIsPlaying(false);
    if (stepIndex > 0) goToIndex(stepIndex - 1);
  };

  const handleNext = () => {
    setIsPlaying(false);
    if (stepIndex < sequence.length - 1) goToIndex(stepIndex + 1);
  };

  const handleReset = () => {
    setIsPlaying(false);
    setPrevStepId(null);
    setStepIndex(0);
  };

  const handleTogglePlay = () => {
    if (isPlaying) {
      setIsPlaying(false);
    } else {
      if (stepIndex >= sequence.length - 1) {
        setPrevStepId(null);
        setStepIndex(0);
      }
      setIsPlaying(true);
    }
  };

  useEffect(() => {
    if (!isPlaying) return undefined;
    const timer = setTimeout(() => {
      if (stepIndex < sequence.length - 1) {
        setPrevStepId(sequence[stepIndex]);
        setStepIndex((i) => i + 1);
      } else {
        setIsPlaying(false);
      }
    }, 2400);
    return () => clearTimeout(timer);
  }, [isPlaying, stepIndex, sequence]);

  return (
    <section className="section" aria-labelledby="t-flujo">
      <header className="section-head">
        <span className="kicker">Sección 2</span>
        <h2 id="t-flujo">Flujo general de información</h2>
        <p>Seguí el recorrido de un mensaje desde que el cliente lo escribe hasta que recibe una respuesta. Hacé clic en cualquier paso o usá los controles.</p>
      </header>

      <div className="toolbar">
        <div className="btn-group">
          <button type="button" className="btn btn-icon" title="Paso anterior" disabled={stepIndex === 0} onClick={handlePrev}>
            <Icon name="stepBack" /><span>Anterior</span>
          </button>
          <button type="button" className="btn btn-primary" title="Reproducir / pausar el recorrido" aria-pressed={isPlaying} onClick={handleTogglePlay}>
            <Icon name={isPlaying ? 'pause' : 'play'} /><span>{isPlaying ? 'Pausar' : 'Reproducir'}</span>
          </button>
          <button type="button" className="btn btn-icon" title="Paso siguiente" disabled={stepIndex === sequence.length - 1} onClick={handleNext}>
            <span>Siguiente</span><Icon name="stepFwd" />
          </button>
          <button type="button" className="btn btn-ghost" title="Volver al comienzo" onClick={handleReset}>
            <Icon name="restart" /><span>Reiniciar</span>
          </button>
        </div>

        <div className="toolbar-group">
          <span className="toolbar-label">Camino a mostrar:</span>
          <div className="segmented segmented-sm">
            <button type="button" className={branch === 'auto' ? 'active' : ''} onClick={() => handleChangeBranch('auto')}>
              <Icon name="checkCircle" size={15} /> Respuesta automática
            </button>
            <button type="button" className={branch === 'human' ? 'active' : ''} onClick={() => handleChangeBranch('human')}>
              <Icon name="headset" size={15} /> Derivación a operador
            </button>
          </div>
        </div>
      </div>

      <div className="flow-progress" role="list" aria-label="Pasos del flujo">
        {sequence.map((id, idx) => {
          const node = FLOW_NODES[id];
          const cls = `fp-step${idx === stepIndex ? ' active' : idx < stepIndex ? ' done' : ''}`;
          return (
            <button
              key={id}
              type="button"
              className={cls}
              title={`Paso ${node.num}: ${node.label.join(' ')}`}
              onClick={() => handleSelectNode(id)}
            >
              {node.num}
            </button>
          );
        })}
      </div>

      <FlowDiagram
        sequence={sequence}
        stepIndex={stepIndex}
        branch={branch}
        prevStepId={prevStepId}
        onSelectNode={handleSelectNode}
      />

      <FlowDetailPanel stepId={currentId} />
    </section>
  );
}

