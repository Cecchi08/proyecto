import React from 'react';
import { FLOW_NODES, FLOW_STEPS } from '../../data/projectData';
import { Icon } from '../UI/Icon';
import { Badge } from '../UI/Badge';
import { TechBlock } from '../UI/TechBlock';

export function FlowDetailPanel({ stepId }) {
  const node = FLOW_NODES[stepId];
  const step = FLOW_STEPS[stepId];
  if (!node || !step) return null;

  return (
    <div className={`card flow-detail c-${node.color}`} aria-live="polite">
      <div key={stepId} className="detail-anim">
        <div className="fd-head">
          <div className="fd-ico">
            <Icon name={node.icon} size={24} />
          </div>
          <div>
            <div className="fd-step">Paso {node.num}</div>
            <h3>{step.title}</h3>
            <div className="status-line">
              <Badge status={step.status} />
            </div>
          </div>
        </div>

        <p className="fd-simple">{step.simple}</p>

        <div className="fd-grid">
          <div className="fd-box">
            <div className="mini-label"><Icon name="inbox" size={14} /> Qué recibe</div>
            <p>{step.receives}</p>
          </div>
          <div className="fd-box">
            <div className="mini-label"><Icon name="workflow" size={14} /> Qué hace</div>
            <p>{step.does}</p>
          </div>
          <div className="fd-box">
            <div className="mini-label"><Icon name="arrowRight" size={14} /> Qué produce</div>
            <p>{step.produces}</p>
          </div>
          <div className="fd-box example">
            <div className="mini-label"><Icon name="chat" size={14} /> Ejemplo</div>
            <p>{step.example}</p>
          </div>
        </div>

        <TechBlock>{step.tech}</TechBlock>
      </div>
    </div>
  );
}

