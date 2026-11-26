import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';

const AppContext = createContext(null);
export const useApp = () => useContext(AppContext);

// Спільний стан: налаштування та рекорди
export function AppProvider({ children }) {
  const [settings, setSettings] = useState({ difficulty: 'medium', dark: false, name: 'Гравець' });
  const [scores, setScores] = useState([]);

  const updateSettings = useCallback((patch) => setSettings((s) => ({ ...s, ...patch })), []);

  // Зберігаємо лише топ-5, відсортовані за спаданням
  const addScore = useCallback((entry) => {
    setScores((prev) => [...prev, entry].sort((a, b) => b.score - a.score).slice(0, 5));
  }, []);

  const value = useMemo(
    () => ({ settings, updateSettings, scores, addScore }),
    [settings, updateSettings, scores, addScore]
  );
  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}
