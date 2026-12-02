import React from 'react';
import { SvgIcon } from '../UI/Icon';

export function FlowNode({ id, node, isActive, isVisited, isDimmed, onSelect }) {
  const cls = `fnode c-${node.color}${isActive ? ' active' : ''}${isVisited ? ' visited' : ''}${isDimmed ? ' dimmed' : ''}`;

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onSelect(id);
    }
  };

  if (node.shape === 'diamond') {
    const pts = `${node.x},${node.y - 62} ${node.x + 62},${node.y} ${node.x},${node.y + 62} ${node.x - 62},${node.y}`;
    return (
      <g
        className={cls}
        tabIndex={0}
        role="button"
        aria-label={`Paso ${node.num}: ${node.label.join(' ')}`}
        aria-pressed={isActive}
        onClick={() => onSelect(id)}
        onKeyDown={handleKeyDown}
      >
        <polygon className="fn-pulse" points={pts} />
        <polygon className="fn-bg" points={pts} />
        <circle className="fn-icobg" cx={node.x} cy={node.y - 12} r="18" />
        <SvgIcon name={node.icon} x={node.x - 10} y={node.y - 22} size={20} />
        <text className="fn-label" x={node.x} y={node.y + 24}>{node.label[0]}</text>
        <circle className="fn-num" cx={node.x} cy={node.y - 62} r="13" />
        <text className="fn-numtxt" x={node.x} y={node.y - 58}>{node.num}</text>
      </g>
    );
  }

  return (
    <g
      className={cls}
      tabIndex={0}
      role="button"
      aria-label={`Paso ${node.num}: ${node.label.join(' ')}`}
      aria-pressed={isActive}
      onClick={() => onSelect(id)}
      onKeyDown={handleKeyDown}
    >
      <rect className="fn-pulse" x={node.x - 80} y={node.y - 46} width="160" height="92" rx="14" />
      <rect className="fn-bg" x={node.x - 80} y={node.y - 46} width="160" height="92" rx="14" />
      <circle className="fn-icobg" cx={node.x} cy={node.y - 16} r="18" />
      <SvgIcon name={node.icon} x={node.x - 10} y={node.y - 26} size={20} />
      {node.label.map((line, i) => (
        <text key={i} className="fn-label" x={node.x} y={node.y + 18 + i * 16}>
          {line}
        </text>
      ))}
      <circle className="fn-num" cx={node.x - 66} cy={node.y - 34} r="13" />
      <text className="fn-numtxt" x={node.x - 66} y={node.y - 30}>{node.num}</text>
    </g>
  );
}

