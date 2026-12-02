import React, { useState, useMemo } from 'react';
import { DECISIONS } from '../../data/projectData';
import { Icon } from '../UI/Icon';
import { Badge } from '../UI/Badge';

const COLUMNS = [
  { key: 'confirmado', title: 'Confirmado', sub: 'Hechos y objetivos acordados del contexto.' },
  { key: 'propuesto',  title: 'Arquitectura propuesta', sub: 'Diseño sugerido para evaluar y validar.' },
  { key: 'pendiente',  title: 'Pendiente de definición', sub: 'Decisiones que deben tomarse en el relevamiento.' }
];

export function DecisionsBoard() {
  const [filter, setFilter] = useState('all');

  const counts = useMemo(() => ({
    confirmado: DECISIONS.filter((d) => d.s === 'confirmado').length,
    propuesto: DECISIONS.filter((d) => d.s === 'propuesto').length,
    pendiente: DECISIONS.filter((d) => d.s === 'pendiente').length
  }), []);

  const visibleColumns = filter === 'all'
    ? COLUMNS
    : COLUMNS.filter((c) => c.key === filter);

  return (
    <>
      <div className="toolbar">
        <div className="toolbar-group">
          <span className="toolbar-label">Mostrar:</span>
          <div className="chip-row" role="group" aria-label="Filtrar decisiones">
            <button
              type="button"
              className={`chip${filter === 'all' ? ' active' : ''}`}
              onClick={() => setFilter('all')}
            >
              Todo ({DECISIONS.length})
            </button>
            <button
              type="button"
              className={`chip${filter === 'confirmado' ? ' active' : ''}`}
              onClick={() => setFilter('confirmado')}
            >
              <span className="dot dot-confirmado" />Confirmado ({counts.confirmado})
            </button>
            <button
              type="button"
              className={`chip${filter === 'propuesto' ? ' active' : ''}`}
              onClick={() => setFilter('propuesto')}
            >
              <span className="dot dot-propuesto" />Propuesto ({counts.propuesto})
            </button>
            <button
              type="button"
              className={`chip${filter === 'pendiente' ? ' active' : ''}`}
              onClick={() => setFilter('pendiente')}
            >
              <span className="dot dot-pendiente" />Pendiente ({counts.pendiente})
            </button>
          </div>
        </div>
      </div>

      <div className="decision-summary">
        <div className="ds-card confirmado">
          <span className="ds-n">{counts.confirmado}</span>
          <span className="ds-l"><strong>Confirmados</strong><br />Contexto actual y objetivo</span>
        </div>
        <div className="ds-card propuesto">
          <span className="ds-n">{counts.propuesto}</span>
          <span className="ds-l"><strong>Propuestos</strong><br />Arquitectura y reglas sugeridas</span>
        </div>
        <div className="ds-card pendiente">
          <span className="ds-n">{counts.pendiente}</span>
          <span className="ds-l"><strong>Pendientes</strong><br />Por definir en el relevamiento</span>
        </div>
      </div>

      <div className={`decision-board${filter !== 'all' ? ' filtered' : ''}`}>
        {visibleColumns.map((col) => {
          const items = DECISIONS.filter((d) => d.s === col.key);
          return (
            <div key={col.key} className={`dcol ${col.key}`}>
              <div className="dcol-head">
                <h3><span className={`dot dot-${col.key}`} /> {col.title}</h3>
                <Badge status={col.key} label={String(items.length)} />
              </div>
              <p className="dcol-sub">{col.sub}</p>
              <div className="ditems">
                {items.map((item, idx) => (
                  <div key={idx} className="ditem">
                    <strong>{item.title}</strong>
                    <p>{item.note}</p>
                    {item.q && (
                      <div className="dq">
                        <Icon name="alert" size={14} />
                        <span>{item.q}</span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}

