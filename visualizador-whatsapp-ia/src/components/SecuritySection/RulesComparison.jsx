import React from 'react';
import { CAN_DO, CANNOT_DO } from '../../data/projectData';
import { Icon } from '../UI/Icon';

export function RulesComparison() {
  return (
    <div className="rules-grid">
      <div className="card rules-card rules-can">
        <div className="rules-head">
          <Icon name="checkCircle" size={22} />
          <h3>Lo que la IA puede hacer</h3>
        </div>
        <ul className="rules-list">
          {CAN_DO.map((item, idx) => (
            <li key={idx}>
              <span className="rl-ico"><Icon name={item.icon} size={17} /></span>
              <span>{item.text}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="card rules-card rules-cannot">
        <div className="rules-head">
          <Icon name="xCircle" size={22} />
          <h3>Lo que la IA no debe hacer</h3>
        </div>
        <ul className="rules-list">
          {CANNOT_DO.map((item, idx) => (
            <li key={idx}>
              <span className="rl-ico"><Icon name={item.icon} size={17} /></span>
              <span>{item.text}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

