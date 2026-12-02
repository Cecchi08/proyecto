import React from 'react';
import { Icon } from '../components/UI/Icon';
import { DecisionsBoard } from '../components/PendingDecisions/DecisionsBoard';

export function PendingPage() {
  return (
    <section className="section" aria-labelledby="t-pen">
      <header className="section-head">
        <span className="kicker">Sección 8</span>
        <h2 id="t-pen">Pendientes y decisiones por definir</h2>
        <p>Qué está confirmado, qué es una propuesta y qué falta decidir. Nada de lo propuesto está implementado todavía.</p>
      </header>

      <DecisionsBoard />

      <div className="callout callout-success">
        <Icon name="flag" size={20} />
        <div>
          <strong>Próximo paso sugerido:</strong> la etapa de relevamiento permitirá convertir los elementos pendientes en decisiones confirmadas.
        </div>
      </div>
    </section>
  );
}

