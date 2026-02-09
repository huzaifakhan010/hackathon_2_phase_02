'use client';

import { createContext, useContext, useEffect, useState } from 'react';
import { UserPreferences } from '@/lib/types';

type Theme = 'light' | 'dark' | 'system';

type ThemeProviderProps = {
  children: React.ReactNode;
  defaultTheme?: Theme;
  storageKey?: string;
};

type ThemeProviderState = {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  userPrefs: UserPreferences | null;
  setUserPrefs: (prefs: Partial<UserPreferences>) => void;
};

const initialState: ThemeProviderState = {
  theme: 'system',
  setTheme: () => null,
  userPrefs: null,
  setUserPrefs: () => null,
};

const ThemeProviderContext = createContext<ThemeProviderState>(initialState);

export function ThemeProvider({
  children,
  defaultTheme = 'system',
  storageKey = 'ui-theme',
  ...props
}: ThemeProviderProps) {
  const [theme, setTheme] = useState<Theme>(defaultTheme);
  const [userPrefs, setUserPrefsState] = useState<UserPreferences | null>(null);
  const [mounted, setMounted] = useState(false);

  // Load theme from localStorage on mount (client-side only)
  useEffect(() => {
    setMounted(true);
    const storedTheme = localStorage.getItem(storageKey) as Theme;
    if (storedTheme) {
      setTheme(storedTheme);
    }
  }, [storageKey]);

  useEffect(() => {
    const root = window.document.documentElement;

    // Get user preferences from localStorage
    const userPrefsStr = localStorage.getItem('user_preferences');
    if (userPrefsStr) {
      try {
        const parsedPrefs = JSON.parse(userPrefsStr);
        setUserPrefsState(parsedPrefs);

        // If user prefers system theme, use system, otherwise use their preference
        if (parsedPrefs.theme === 'system') {
          const systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches
            ? 'dark'
            : 'light';
          setTheme(systemTheme as Theme);
        } else {
          setTheme(parsedPrefs.theme);
        }
      } catch (e) {
        console.error('Error parsing user preferences:', e);
      }
    }

    // Update the class on the root element
    root.classList.remove('light', 'dark');

    if (theme === 'system') {
      const systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches
        ? 'dark'
        : 'light';
      root.classList.add(systemTheme);
    } else {
      root.classList.add(theme);
    }
  }, [theme]);

  const setUserPrefs = (newPrefs: Partial<UserPreferences>) => {
    setUserPrefsState(prev => {
      const updatedPrefs = { ...prev, ...newPrefs } as UserPreferences;

      // Save to localStorage
      localStorage.setItem('user_preferences', JSON.stringify(updatedPrefs));

      // Update theme if it changed
      if (newPrefs.theme) {
        if (newPrefs.theme === 'system') {
          const systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches
            ? 'dark'
            : 'light';
          setTheme(systemTheme as Theme);
        } else {
          setTheme(newPrefs.theme);
        }
      }

      return updatedPrefs;
    });
  };

  return (
    <ThemeProviderContext.Provider
      value={{
        theme,
        setTheme: (theme: Theme) => {
          localStorage.setItem(storageKey, theme);
          setTheme(theme);
        },
        userPrefs,
        setUserPrefs
      }}
      {...props}
    >
      {children}
    </ThemeProviderContext.Provider>
  );
}

export const useTheme = () => {
  const context = useContext(ThemeProviderContext);

  if (context === undefined)
    throw new Error('useTheme must be used within a ThemeProvider');

  return context;
};