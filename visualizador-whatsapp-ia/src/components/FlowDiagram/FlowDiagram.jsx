import React, { useEffect, useRef } from 'react';
import { FLOW_NODES, FLOW_EDGES } from '../../data/projectData';
import { FlowNode } from '../FlowNode/FlowNode';
import { SvgIcon } from '../UI/Icon';

export function FlowDiagram({ sequence, stepIndex, branch, prevStepId, onSelectNode }) {
  const pathRefs = useRef({});
  const tokenRef = useRef(null);
  const rafRef = useRef(null);

  const activeId = sequence[stepIndex];
  const visitedSet = new Set(sequence.slice(0, stepIndex));
  const otherBranch = branch === 'auto' ? 'human' : 'auto';

  /* Anima el token de mensaje desde el nodo anterior al actual sin provocar re-renders */
  useEffect(() => {
    const tokenEl = tokenRef.current;
    if (!tokenEl) return;

    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }

    const activeNode = FLOW_NODES[activeId];
    const tokenY = activeNode.shape === 'diamond' ? activeNode.y - 76 : activeNode.y - 54;
    const edgeKey = prevStepId ? `${prevStepId}->${activeId}` : null;
    const pathEl = edgeKey ? pathRefs.current[edgeKey] : null;
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (!pathEl || reduced || typeof pathEl.getTotalLength !== 'function') {
      tokenEl.setAttribute('transform', `translate(${activeNode.x}, ${tokenY})`);
      return;
    }

    const totalLen = pathEl.getTotalLength();
    const duration = 560;
    let start = null;

    const step = (ts) => {
      if (start === null) start = ts;
      const p = Math.min(1, (ts - start) / duration);
      const eased = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
      const pt = pathEl.getPointAtLength(totalLen * eased);
      tokenEl.setAttribute('transform', `translate(${pt.x}, ${pt.y})`);
      if (p < 1) {
        rafRef.current = requestAnimationFrame(step);
      } else {
        tokenEl.setAttribute('transform', `translate(${activeNode.x}, ${tokenY})`);
        rafRef.current = null;
      }
    };

    rafRef.current = requestAnimationFrame(step);

    return () => {
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [activeId, prevStepId]);

  const activeNode = FLOW_NODES[activeId];

  return (
    <div className="card diagram-card">
      <svg className="diagram" viewBox="0 0 1200 580" role="img" aria-label="Diagrama del flujo de información">
        <defs>
          <marker id="arr-def" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M0,1 L9,5 L0,9 z" fill="#cbd5e1" />
          </marker>
          <marker id="arr-vis" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M0,1 L9,5 L0,9 z" fill="#9fb3f5" />
          </marker>
          <marker id="arr-act" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M0,1 L9,5 L0,9 z" fill="#2f54d8" />
          </marker>
        </defs>

        {/* Zonas de contexto */}
        <rect className="flow-zone-bg" x="14" y="28" width="1172" height="148" rx="16" />
        <text className="flow-zone" x="30" y="50">1 · Recepción, contexto y análisis</text>

        <rect className="flow-zone-bg" x="14" y="232" width="1172" height="332" rx="16" />
        <text className="flow-zone" x="30" y="256">2 · Validación, decisión (bifurcación) y cierre</text>

        {/* Conexiones */}
        {FLOW_EDGES.map((edge) => {
          const key = `${edge.from}->${edge.to}`;
          const isDimmed = edge.kind === otherBranch;
          const fromIdx = sequence.indexOf(edge.from);
          const toIdx = sequence.indexOf(edge.to);
          const isInSeq = fromIdx !== -1 && toIdx === fromIdx + 1;
          const isEdgeActive = isInSeq && toIdx === stepIndex;
          const isEdgeVisited = isInSeq && toIdx < stepIndex;

          const edgeCls = `fedge${edge.kind === 'loop' ? ' loop' : ''}${isEdgeActive ? ' active' : ''}${isEdgeVisited ? ' visited' : ''}${isDimmed ? ' dimmed' : ''}`;
          const marker = isEdgeActive ? 'url(#arr-act)' : isEdgeVisited ? 'url(#arr-vis)' : 'url(#arr-def)';

          return (
            <g key={key}>
              <path
                ref={(el) => {
                  if (el) pathRefs.current[key] = el;
                }}
                className={edgeCls}
                d={edge.d}
                markerEnd={marker}
              />
              {edge.label && (
                <text
                  className={`fedge-label${edge.kind ? ` ${edge.kind}` : ''}${isDimmed ? ' dimmed' : ''}`}
                  x={edge.lx}
                  y={edge.ly}
                  textAnchor={edge.anchor || 'middle'}
                >
                  {edge.label}
                </text>
              )}
            </g>
          );
        })}

        {/* Nodos */}
        {Object.entries(FLOW_NODES).map(([id, node]) => (
          <FlowNode
            key={id}
            id={id}
            node={node}
            isActive={id === activeId}
            isVisited={visitedSet.has(id)}
            isDimmed={id === otherBranch}
            onSelect={onSelectNode}
          />
        ))}

        {/* Token de mensaje animado */}
        <g
          ref={tokenRef}
          transform={`translate(${activeNode.x}, ${activeNode.y - 54})`}
          style={{ pointerEvents: 'none' }}
        >
          <circle className="token-halo" r="18" />
          <circle className="token-core" r="12" />
          <SvgIcon name="chat" x={-6} y={-6} size={12} className="token-ico" />
        </g>
      </svg>
    </div>
  );
}

