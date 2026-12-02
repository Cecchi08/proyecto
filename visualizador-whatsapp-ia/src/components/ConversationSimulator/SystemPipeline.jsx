import React from 'react';
import { SIM_NODES } from '../../data/projectData';
import { Icon } from '../UI/Icon';

export function SystemPipeline({ activeNodeId, doneNodeIds }) {
  const topNodes = SIM_NODES.filter((n) => !n.half && n.id !== 'log');
  const branchNodes = SIM_NODES.filter((n) => n.half);
  const logNode = SIM_NODES.find((n) => n.id === 'log');

  const renderNode = (node) => {
    const isActive = node.id === activeNodeId;
    const isDone = !isActive && doneNodeIds.has(node.id);
    const cls = `pipe-node c-${node.color}${isActive ? ' active' : ''}${isDone ? ' done' : ''}`;
    return (
      <div key={node.id} className={cls}>
        <div className="pn-ico">
          <Icon name={node.icon} size={16} />
        </div>
        <div className="pn-label">
          {node.label}
          {node.sub && <span className="pn-sub">{node.sub}</span>}
        </div>
      </div>
    );
  };

  return (
    <div className="card sim-pipeline">
      <div className="card-title">
        <Icon name="workflow" /> Recorrido dentro del sistema
      </div>
      <div className="pipeline">
        {topNodes.map((node, i) => (
          <React.Fragment key={node.id}>
            {renderNode(node)}
            {i < topNodes.length - 1 && <div className="pipe-arrow" aria-hidden="true" />}
          </React.Fragment>
        ))}

        <div className="pipe-arrow" aria-hidden="true" />
        <div className="pipe-row">
          {branchNodes.map((node) => renderNode(node))}
        </div>

        <div className="pipe-arrow" aria-hidden="true" />
        {logNode && renderNode(logNode)}
      </div>
    </div>
  );
}

