import React from 'react';
import { Icon } from '../components/UI/Icon';
import { ProjectTimeline } from '../components/Timeline/ProjectTimeline';

export function TimelinePage() {
  return (
    <section className="section" aria-labelledby="t-eta">
      <header className="section-head">
        <span className="kicker">Sección 6</span>
        <h2 id="t-eta">Etapas previstas del proyecto</h2>
        <p>El camino propuesto para construir la solución de forma ordenada y segura. Hacé clic en cada etapa.</p>
      </header>

      <div className="callout callout-info">
        <Icon name="clock" size={20} />
        <div>Las duraciones y fechas no se muestran porque todavía no están definidas: dependen del resultado del relevamiento.</div>
      </div>

      <ProjectTimeline />
    </section>
  );
}

