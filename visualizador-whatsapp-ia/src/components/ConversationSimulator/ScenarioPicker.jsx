import React from 'react';
import { Icon } from '../UI/Icon';

export function ScenarioPicker({ scenarios, activeId, onSelect }) {
  return (
    <div className="scenario-picker" role="tablist" aria-label="Escenarios de simulación">
      {scenarios.map((sc) => {
        const isActive = sc.id === activeId;
        return (
          <button
            key={sc.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            className={`scenario${isActive ? ' active' : ''}`}
            onClick={() => onSelect(sc.id)}
          >
            <div className="sc-top">
              <span className="sc-letter">{sc.id}</span>
              <span className="sc-title">{sc.title}</span>
            </div>
            <p className="sc-msg">«{sc.firstMessage}»</p>
            <span className={`sc-outcome tone-${sc.tone}`}>
              <Icon name={sc.icon} size={14} /> {sc.outcome}
            </span>
          </button>
        );
      })}
    </div>
  );
}

