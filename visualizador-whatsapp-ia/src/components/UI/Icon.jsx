import React from 'react';
import { ICON_SHAPES } from '../../data/icons';

export function Icon({ name, size = 18, className = '' }) {
  const shape = ICON_SHAPES[name] || ICON_SHAPES.circle;
  return (
    <svg
      className={className ? `ico ${className}` : 'ico'}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {shape}
    </svg>
  );
}

/* Inserta un ícono dentro de otro <svg> (diagramas). */
export function SvgIcon({ name, x = 0, y = 0, size = 24, className = 'node-ico' }) {
  const shape = ICON_SHAPES[name] || ICON_SHAPES.circle;
  const scale = size / 24;
  return (
    <g
      className={className}
      transform={`translate(${x}, ${y}) scale(${scale})`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {shape}
    </g>
  );
}

