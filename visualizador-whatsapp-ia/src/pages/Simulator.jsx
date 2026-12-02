import React, { useState, useEffect, useMemo } from 'react';
import { SCENARIOS } from '../data/projectData';
import { Icon } from '../components/UI/Icon';
import { ScenarioPicker } from '../components/ConversationSimulator/ScenarioPicker';
import { PhoneChat } from '../components/ConversationSimulator/PhoneChat';
import { SystemPipeline } from '../components/ConversationSimulator/SystemPipeline';
import { SimulatorPanel } from '../components/ConversationSimulator/SimulatorPanel';

const SPEEDS = [
  { value: 1.5, label: 'Lenta' },
  { value: 1,   label: 'Normal' },
  { value: 0.6, label: 'Rápida' }
];

export function Simulator() {
  const [scenarioId, setScenarioId] = useState(SCENARIOS[0].id);
  const [stepIndex, setStepIndex] = useState(-1);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);

  const scenario = useMemo(
    () => SCENARIOS.find((s) => s.id === scenarioId) || SCENARIOS[0],
    [scenarioId]
  );

  const totalSteps = scenario.steps.length;
  const currentStep = stepIndex >= 0 ? scenario.steps[stepIndex] : null;

  const messages = useMemo(() => {
    if (stepIndex < 0) return [];
    const list = [];
    for (let i = 0; i <= stepIndex; i++) {
      const s = scenario.steps[i];
      if (s.msg) {
        const min = String(10 + Math.floor(i / 2)).padStart(2, '0');
        list.push({ ...s.msg, time: `10:${min}` });
      }
    }
    return list;
  }, [scenario, stepIndex]);

  const doneNodeIds = useMemo(() => {
    const set = new Set();
    for (let i = 0; i < stepIndex; i++) {
      set.add(scenario.steps[i].node);
    }
    return set;
  }, [scenario, stepIndex]);

  const phoneStatus = useMemo(() => {
    if (!currentStep) return 'Asistente virtual';
    if (currentStep.state === 'EN_ATENCION_HUMANA') return 'Operador humano atendiendo';
    if (currentStep.state === 'DERIVADO_A_OPERADOR') return 'Derivando a un operador…';
    if (['ia', 'val', 'cls', 'ctx'].includes(currentStep.node)) return 'Procesando consulta…';
    return 'Asistente virtual';
  }, [currentStep]);

  const isTyping = Boolean(
    currentStep &&
    !currentStep.msg &&
    ['ia', 'val', 'dec'].includes(currentStep.node)
  );

  const handleSelectScenario = (id) => {
    setIsPlaying(false);
    setScenarioId(id);
    setStepIndex(-1);
  };

  const handlePrev = () => {
    setIsPlaying(false);
    setStepIndex((i) => Math.max(-1, i - 1));
  };

  const handleNext = () => {
    setIsPlaying(false);
    setStepIndex((i) => Math.min(totalSteps - 1, i + 1));
  };

  const handleReset = () => {
    setIsPlaying(false);
    setStepIndex(-1);
  };

  const handleTogglePlay = () => {
    if (isPlaying) {
      setIsPlaying(false);
    } else {
      if (stepIndex >= totalSteps - 1) {
        setStepIndex(0);
      } else if (stepIndex === -1) {
        setStepIndex(0);
      }
      setIsPlaying(true);
    }
  };

  const handleJumpToStep = (idx) => {
    setIsPlaying(false);
    setStepIndex(idx);
  };

  useEffect(() => {
    if (!isPlaying) return undefined;
    if (stepIndex >= totalSteps - 1) {
      setIsPlaying(false);
      return undefined;
    }
    const baseDelay = currentStep?.msg ? 2400 : 1850;
    const timer = setTimeout(() => {
      setStepIndex((i) => i + 1);
    }, Math.round(baseDelay * speed));
    return () => clearTimeout(timer);
  }, [isPlaying, stepIndex, totalSteps, speed, currentStep]);

  return (
    <section className="section" aria-labelledby="t-sim">
      <header className="section-head">
        <span className="kicker">Sección 3</span>
        <h2 id="t-sim">Simulador de conversaciones</h2>
        <p>Elegí una situación y observá, paso a paso, qué hace el sistema por dentro. Todas las conversaciones son de ejemplo.</p>
      </header>

      <ScenarioPicker
        scenarios={SCENARIOS}
        activeId={scenarioId}
        onSelect={handleSelectScenario}
      />

      <div className="toolbar">
        <div className="btn-group">
          <button type="button" className="btn btn-icon" title="Paso anterior" disabled={stepIndex < 0} onClick={handlePrev}>
            <Icon name="stepBack" /><span>Anterior</span>
          </button>
          <button type="button" className="btn btn-primary" title="Reproducir / pausar" aria-pressed={isPlaying} onClick={handleTogglePlay}>
            <Icon name={isPlaying ? 'pause' : 'play'} /><span>{isPlaying ? 'Pausar' : 'Reproducir'}</span>
          </button>
          <button type="button" className="btn btn-icon" title="Paso siguiente" disabled={stepIndex >= totalSteps - 1} onClick={handleNext}>
            <span>Siguiente paso</span><Icon name="stepFwd" />
          </button>
          <button type="button" className="btn btn-ghost" title="Reiniciar el escenario" onClick={handleReset}>
            <Icon name="restart" /><span>Reiniciar</span>
          </button>
        </div>

        <div className="toolbar-group">
          <span className="toolbar-label">Velocidad:</span>
          <div className="segmented segmented-sm">
            {SPEEDS.map((s) => (
              <button
                key={s.value}
                type="button"
                className={speed === s.value ? 'active' : ''}
                onClick={() => setSpeed(s.value)}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="sim-layout">
        <PhoneChat
          messages={messages}
          statusText={phoneStatus}
          isTyping={isTyping}
          scenarioSummary={scenario.summary}
        />

        <SystemPipeline
          activeNodeId={currentStep ? currentStep.node : null}
          doneNodeIds={doneNodeIds}
        />

        <SimulatorPanel
          scenario={scenario}
          stepIndex={stepIndex}
          onJumpToStep={handleJumpToStep}
        />
      </div>
    </section>
  );
}

