import React from 'react';
import { GlossaryList } from '../components/Glossary/GlossaryList';

export function GlossaryPage() {
  return (
    <section className="section" aria-labelledby="t-glo">
      <header className="section-head">
        <span className="kicker">Sección 7</span>
        <h2 id="t-glo">Glosario para personas no técnicas</h2>
        <p>Las palabras técnicas del proyecto, explicadas con ejemplos de la vida cotidiana. Hacé clic en una tarjeta para ver más.</p>
      </header>

      <GlossaryList />
    </section>
  );
}

