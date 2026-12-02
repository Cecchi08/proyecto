import React from 'react';
import { useMode } from '../../hooks/ModeContext';
import { Icon } from './Icon';

export function TechBlock({ children, title = 'Detalle técnico' }) {
  const mode = useMode();
  if (mode !== 'tech') return null;

  return (
    <div className="tech-block">
      <div className="tech-title">
        <Icon name="code" size={14} /> {title}
      </div>
      {typeof children === 'string' ? <p>{children}</p> : children}
    </div>
  );
}

