import React, { createContext, useContext } from 'react';

const ModeContext = createContext('simple');

export function ModeProvider({ mode, children }) {
  return <ModeContext.Provider value={mode}>{children}</ModeContext.Provider>;
}

export function useMode() {
  return useContext(ModeContext);
}

