import { useEffect, useState } from 'react';

const STORAGE_KEY = 'theme';

export const useDarkTheme = () => {
  const [isDark, setIsDark] = useState(() => document.documentElement.classList.contains('dark'));

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
  }, [isDark]);

  const toggleDarkTheme = () => {
    const next = !isDark;
    setIsDark(next);

    try {
      localStorage.setItem(STORAGE_KEY, next ? 'dark' : 'light');
    } catch {
      // storage unavailable: apply for this session only
    }
  };

  return { isDark, toggleDarkTheme };
};
