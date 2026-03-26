import { createContext, useContext } from 'react';

export const themes = {
  dark: {
    bg: '#0a0c10',
    surface: '#111318',
    surface2: '#181c24',
    border: '#1f2535',
    accent: '#00e5ff',
    accent2: '#ff3d71',
    accent3: '#7b61ff',
    text: '#e2e8f4',
    textMuted: '#6b7592',
    green: '#00ff88',
    yellow: '#ffd600',
    cardBg: '#111318',
  },
  light: {
    bg: '#f5f7fa',
    surface: '#ffffff',
    surface2: '#eff2f5',
    border: '#d0d7e0',
    accent: '#0084d4',
    accent2: '#d94456',
    accent3: '#6c5ce7',
    text: '#1a1e29',
    textMuted: '#5a6675',
    green: '#00c76a',
    yellow: '#f0a500',
    cardBg: '#ffffff',
  },
};

export const ThemeContext = createContext({ theme: themes.dark, themeMode: 'dark', toggleTheme: () => {} });
export const useTheme = () => useContext(ThemeContext);
