import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';

interface ColorModeContextType {
  darkMode: boolean;
  toggleColorMode: () => void;
}

const ColorModeContext = createContext<ColorModeContextType>({
  darkMode: false,
  toggleColorMode: () => {},
});

export const useColorMode = () => useContext(ColorModeContext);

const STORAGE_KEY = 'yamtoken-color-mode';

const getInitialMode = (): boolean => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored !== null) return stored === 'dark';
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  } catch {
    return false;
  }
};

export const ColorModeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [darkMode, setDarkMode] = useState<boolean>(getInitialMode);

  const toggleColorMode = useCallback(() => {
    setDarkMode(prev => {
      const next = !prev;
      try {
        localStorage.setItem(STORAGE_KEY, next ? 'dark' : 'light');
      } catch {}
      return next;
    });
  }, []);

  const value = useMemo(() => ({ darkMode, toggleColorMode }), [darkMode, toggleColorMode]);

  return (
    <ColorModeContext.Provider value={value}>
      {children}
    </ColorModeContext.Provider>
  );
};

export default ColorModeContext;
