import React, { useState, useEffect, useCallback } from 'react';
import { SECTIONS } from './data/projectData';
import { ModeProvider } from './hooks/ModeContext';
import { useFullscreen } from './hooks/useFullscreen';
import { useToast } from './hooks/useToast';
import { Sidebar } from './components/Sidebar/Sidebar';
import { Header } from './components/Header/Header';
import { Toast } from './components/UI/Toast';

import { Home } from './pages/Home';
import { Architecture } from './pages/Architecture';
import { Simulator } from './pages/Simulator';
import { StateMachinePage } from './pages/StateMachinePage';
import { Security } from './pages/Security';
import { TimelinePage } from './pages/TimelinePage';
import { GlossaryPage } from './pages/GlossaryPage';
import { PendingPage } from './pages/PendingPage';

const SECTION_IDS = SECTIONS.map((s) => s.id);

function getInitialSection() {
  const hash = window.location.hash.replace('#', '');
  return SECTION_IDS.includes(hash) ? hash : SECTIONS[0].id;
}

export default function App() {
  const [activeId, setActiveId] = useState(getInitialSection);
  const [visitedIds, setVisitedIds] = useState(() => new Set([getInitialSection()]));
  const [mode, setMode] = useState('simple');
  const [sidebarHidden, setSidebarHidden] = useState(false);
  const [sidebarOpenMobile, setSidebarOpenMobile] = useState(false);

  const { toggle: toggleFullscreen } = useFullscreen();
  const { message: toastMsg, visible: toastVisible, showToast } = useToast();

  const currentIndex = Math.max(0, SECTIONS.findIndex((s) => s.id === activeId));
  const currentSection = SECTIONS[currentIndex];

  const navigate = useCallback((id) => {
    if (!SECTION_IDS.includes(id)) return;
    setActiveId(id);
    setVisitedIds((prev) => {
      if (prev.has(id)) return prev;
      const next = new Set(prev);
      next.add(id);
      return next;
    });
    setSidebarOpenMobile(false);
    if (window.location.hash !== `#${id}`) {
      window.history.replaceState(null, '', `#${id}`);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handlePrevSection = useCallback(() => {
    if (currentIndex > 0) navigate(SECTIONS[currentIndex - 1].id);
  }, [currentIndex, navigate]);

  const handleNextSection = useCallback(() => {
    if (currentIndex < SECTIONS.length - 1) navigate(SECTIONS[currentIndex + 1].id);
  }, [currentIndex, navigate]);

  const handleModeChange = useCallback((nextMode) => {
    if (nextMode === mode) return;
    setMode(nextMode);
    showToast(
      nextMode === 'tech'
        ? 'Detalle técnico activado'
        : 'Modo simple activado'
    );
  }, [mode, showToast]);

  const handleToggleSidebar = useCallback(() => {
    if (window.innerWidth <= 960) {
      setSidebarOpenMobile((v) => !v);
    } else {
      setSidebarHidden((v) => !v);
    }
  }, []);

  /* Sincronización con hash del navegador */
  useEffect(() => {
    const onHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      if (SECTION_IDS.includes(hash)) {
        setActiveId(hash);
        setVisitedIds((prev) => new Set(prev).add(hash));
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  /* Atajos de teclado: ← → para secciones, F para pantalla completa */
  useEffect(() => {
    const onKeyDown = (e) => {
      const tag = e.target?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || e.target?.isContentEditable) return;
      if (e.altKey || e.ctrlKey || e.metaKey) return;

      if (e.key === 'ArrowLeft') {
        handlePrevSection();
      } else if (e.key === 'ArrowRight') {
        handleNextSection();
      } else if (e.key === 'f' || e.key === 'F') {
        toggleFullscreen();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handlePrevSection, handleNextSection, toggleFullscreen]);

  const appClass = `app${sidebarHidden ? ' sidebar-hidden' : ''}${sidebarOpenMobile ? ' sidebar-open' : ''}`;

  const renderPage = () => {
    switch (activeId) {
      case 'inicio':     return <Home onNavigate={navigate} />;
      case 'flujo':      return <Architecture />;
      case 'simulador':  return <Simulator />;
      case 'estados':    return <StateMachinePage />;
      case 'seguridad':  return <Security />;
      case 'etapas':     return <TimelinePage />;
      case 'glosario':   return <GlossaryPage />;
      case 'pendientes': return <PendingPage />;
      default:           return <Home onNavigate={navigate} />;
    }
  };

  return (
    <ModeProvider mode={mode}>
      <div className={appClass}>
        <Sidebar
          sections={SECTIONS}
          activeId={activeId}
          visitedIds={visitedIds}
          onSelect={navigate}
        />

        {sidebarOpenMobile && (
          <div
            className="sidebar-backdrop"
            aria-hidden="true"
            onClick={() => setSidebarOpenMobile(false)}
          />
        )}

        <div className="main">
          <Header
            currentIndex={currentIndex}
            totalSections={SECTIONS.length}
            currentTitle={currentSection.label}
            mode={mode}
            onModeChange={handleModeChange}
            onToggleSidebar={handleToggleSidebar}
            onPrev={handlePrevSection}
            onNext={handleNextSection}
            onToggleFullscreen={toggleFullscreen}
          />

          <main className="content">
            {renderPage()}
          </main>
        </div>

        <Toast message={toastMsg} visible={toastVisible} />
      </div>
    </ModeProvider>
  );
}

