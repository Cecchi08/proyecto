import React from 'react';
import { Icon } from '../UI/Icon';

export function Header({
  currentIndex,
  totalSections,
  currentTitle,
  mode,
  onModeChange,
  onToggleSidebar,
  onPrev,
  onNext,
  onToggleFullscreen
}) {
  const num = String(currentIndex + 1).padStart(2, '0');
  const progressPct = ((currentIndex + 1) / totalSections) * 100;

  return (
    <>
      <header className="topbar">
        <button
          type="button"
          className="icon-btn"
          title="Mostrar u ocultar el menú"
          aria-label="Menú"
          onClick={onToggleSidebar}
        >
          <Icon name="menu" />
        </button>

        <div className="topbar-title">
          <span className="topbar-num">{num}</span>
          <span className="topbar-name">{currentTitle}</span>
        </div>

        <div className="topbar-spacer" />

        <div className="segmented" role="group" aria-label="Nivel de explicación">
          <button
            type="button"
            className={mode === 'simple' ? 'active' : ''}
            title="Explicaciones cortas y accesibles"
            onClick={() => onModeChange('simple')}
          >
            Modo simple
          </button>
          <button
            type="button"
            className={mode === 'tech' ? 'active' : ''}
            title="Muestra además qué sucede internamente"
            onClick={() => onModeChange('tech')}
          >
            Detalle técnico
          </button>
        </div>

        <div className="pres-controls">
          <button
            type="button"
            className="icon-btn"
            title="Sección anterior (←)"
            aria-label="Sección anterior"
            disabled={currentIndex === 0}
            onClick={onPrev}
          >
            <Icon name="prev" />
          </button>
          <span className="section-counter">
            {currentIndex + 1} / {totalSections}
          </span>
          <button
            type="button"
            className="icon-btn"
            title="Sección siguiente (→)"
            aria-label="Sección siguiente"
            disabled={currentIndex === totalSections - 1}
            onClick={onNext}
          >
            <Icon name="next" />
          </button>
          <button
            type="button"
            className="icon-btn"
            title="Pantalla completa (F)"
            aria-label="Pantalla completa"
            onClick={onToggleFullscreen}
          >
            <Icon name="fullscreen" />
          </button>
        </div>
      </header>

      <div className="progress" aria-hidden="true">
        <div className="progress-bar" style={{ width: `${progressPct}%` }} />
      </div>
    </>
  );
}

