import React, { createContext, useContext, useEffect, useState } from 'react';
import { Briefcase, Leaf, Moon, Palette, type LucideIcon } from 'lucide-react';

// Each theme is an Arc-style "space": it recolors the gradient frame around
// the page as well as the page itself.
type Theme = 'professional' | 'dark' | 'creative' | 'minimal';

interface ThemeOption {
  name: Theme;
  label: string;
  description: string;
  icon: LucideIcon;
}

interface ThemeContextType {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  themes: ThemeOption[];
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const themes: ThemeOption[] = [
  { name: 'professional', label: 'Professional', description: 'Clean and corporate', icon: Briefcase },
  { name: 'dark', label: 'Dark', description: 'Elegant dark mode', icon: Moon },
  { name: 'creative', label: 'Creative', description: 'Vibrant and artistic', icon: Palette },
  { name: 'minimal', label: 'Minimal', description: 'Nature-inspired simplicity', icon: Leaf },
];

const STORAGE_KEY = 'portfolio-space';
const DEFAULT_THEME: Theme = 'dark';

function readStoredTheme(): Theme {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (themes.some((t) => t.name === stored)) return stored as Theme;
  } catch {
    // Storage can be unavailable (private mode, blocked site data).
  }
  return DEFAULT_THEME;
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>(readStoredTheme);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove('professional', 'dark', 'creative', 'minimal');
    if (theme !== 'professional') root.classList.add(theme);
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      // Ignore: the choice just won't persist.
    }
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme, themes }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
