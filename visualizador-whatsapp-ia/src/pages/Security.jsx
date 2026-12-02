import React from 'react';
import { RulesComparison } from '../components/SecuritySection/RulesComparison';
import { ResponseValidator } from '../components/SecuritySection/ResponseValidator';
import { OperatorTakeover } from '../components/SecuritySection/OperatorTakeover';

export function Security() {
  return (
    <section className="section" aria-labelledby="t-seg">
      <header className="section-head">
        <span className="kicker">Sección 5</span>
        <h2 id="t-seg">Seguridad y control de la inteligencia artificial</h2>
        <p>La IA trabaja dentro de límites claros. Ninguna respuesta se envía sin pasar antes por una revisión automática.</p>
      </header>

      <RulesComparison />
      <ResponseValidator />
      <OperatorTakeover />
    </section>
  );
}

