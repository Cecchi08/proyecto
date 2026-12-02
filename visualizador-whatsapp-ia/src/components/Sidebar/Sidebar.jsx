import React from 'react';
import { Icon } from '../UI/Icon';
import { Badge } from '../UI/Badge';

export function Sidebar({ sections, activeId, visitedIds, onSelect }) {
  return (
    <aside className="sidebar" aria-label="Secciones">
      <div className="brand">
        <div className="brand-mark">
          <Icon name="whatsapp" size={22} />
        </div>
        <div className="brand-text">
          <strong>Atención con IA</strong>
          <span>Visualizador del proyecto</span>
        </div>
      </div>

      <nav className="nav">
        {sections.map((section, idx) => {
          const isActive = section.id === activeId;
          const isVisited = visitedIds.has(section.id);
          const num = String(idx + 1).padStart(2, '0');
          return (
            <button
              key={section.id}
              type="button"
              className={`nav-item${isActive ? ' active' : ''}${isVisited ? ' visited' : ''}`}
              aria-current={isActive ? 'page' : undefined}
              onClick={() => onSelect(section.id)}
            >
              <span className="nav-num">{num}</span>
              <span className="nav-label">{section.label}</span>
              <span className="nav-check" aria-hidden="true">
                <Icon name="check" size={14} />
              </span>
            </button>
          );
        })}
      </nav>

      <div className="sidebar-foot">
        <div className="legend-title">Referencias</div>
        <div className="legend-row"><Badge status="confirmado" /></div>
        <div className="legend-row"><Badge status="propuesto" /></div>
        <div className="legend-row"><Badge status="pendiente" /></div>
        <p className="foot-note">
          <Icon name="lock" size={14} /> Datos 100 % ficticios · Funciona sin Internet
        </p>
      </div>
    </aside>
  );
}

