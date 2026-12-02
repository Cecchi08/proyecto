import React, { useState, useEffect } from 'react';
import { SECURITY_CHECKS, SECURITY_TESTS } from '../../data/projectData';
import { Icon } from '../UI/Icon';
import { TechBlock } from '../UI/TechBlock';

export function ResponseValidator() {
  const [selectedId, setSelectedId] = useState(SECURITY_TESTS[0].id);
  const [revealedCount, setRevealedCount] = useState(SECURITY_CHECKS.length);

  const selectedTest = SECURITY_TESTS.find((t) => t.id === selectedId) || SECURITY_TESTS[0];
  const isFinished = revealedCount >= SECURITY_CHECKS.length;

  useEffect(() => {
    if (revealedCount >= SECURITY_CHECKS.length) return undefined;
    const timer = setTimeout(() => {
      setRevealedCount((c) => c + 1);
    }, 220);
    return () => clearTimeout(timer);
  }, [revealedCount, selectedId]);

  const handleSelectTest = (id) => {
    setSelectedId(id);
    setRevealedCount(0);
  };

  return (
    <div className="block">
      <div className="block-head">
        <h2>Cómo se revisa cada respuesta</h2>
        <p>Elegí una respuesta que la IA podría proponer y mirá cómo pasa por los controles.</p>
      </div>

      <div className="validator">
        <div className="card validator-col">
          <div className="card-title">
            <Icon name="sparkle" /> 1. Respuesta propuesta por la IA
          </div>
          <div className="test-list">
            {SECURITY_TESTS.map((t) => (
              <button
                key={t.id}
                type="button"
                className={`test-btn${t.id === selectedId ? ' active' : ''}`}
                onClick={() => handleSelectTest(t.id)}
              >
                «{t.text}»
                <em>{t.context}</em>
              </button>
            ))}
          </div>
        </div>

        <div className="card validator-col">
          <div className="card-title">
            <Icon name="shieldCheck" /> 2. Controles de seguridad
          </div>
          <div className="check-list">
            {SECURITY_CHECKS.map((chk, idx) => {
              const isRevealed = idx < revealedCount;
              const isChecking = idx === revealedCount;
              const res = selectedTest.results[chk.id];
              const stateCls = isRevealed ? res : isChecking ? 'checking' : '';
              return (
                <div key={chk.id} className={`vcheck${stateCls ? ` ${stateCls}` : ''}`}>
                  <span className="vc-state">
                    {isRevealed ? (
                      <Icon name={res === 'ok' ? 'check' : 'x'} size={14} />
                    ) : isChecking ? (
                      <Icon name="refresh" size={14} />
                    ) : (
                      <Icon name="dot" size={12} />
                    )}
                  </span>
                  <span>{chk.label}</span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="card validator-col">
          <div className="card-title">
            <Icon name="branch" /> 3. Resultado
          </div>
          <div
            className={`verdict${isFinished ? ` ${selectedTest.outcome}` : ''}`}
            aria-live="polite"
          >
            {!isFinished ? (
              <>
                <div className="v-ico"><Icon name="shield" size={28} /></div>
                <strong>Revisando reglas…</strong>
                <p>Verificando que la respuesta sea segura antes de enviarla.</p>
              </>
            ) : selectedTest.outcome === 'send' ? (
              <>
                <div className="v-ico"><Icon name="checkCircle" size={30} /></div>
                <strong>Respuesta aprobada</strong>
                <p>{selectedTest.verdict}</p>
              </>
            ) : (
              <>
                <div className="v-ico"><Icon name="headset" size={30} /></div>
                <strong>Bloqueada · Se deriva</strong>
                <p>{selectedTest.verdict}</p>
              </>
            )}
          </div>
        </div>
      </div>

      <TechBlock>
        Se propone combinar controles deterministas (reglas escritas, listas de frases prohibidas, detección de datos personales y de promesas)
        con la salida estructurada del modelo (intención, confianza, necesidad de derivación). Si la confianza está por debajo de un umbral definido
        o alguna regla falla, la respuesta no se envía y la conversación se deriva. Las reglas concretas se definirán en la etapa de diseño.
      </TechBlock>
    </div>
  );
}

