import { useState, useEffect } from 'react';
import { useTheme as useThemeProvider } from '@/components/theme/ThemeProvider';
import { UserPreferences } from '@/lib/types';

// Custom hook that extends the theme provider with additional functionality
export const useTheme = () => {
  const themeProvider = useThemeProvider();
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Toggle between light and dark themes
  const toggleTheme = () => {
    const newTheme = themeProvider.theme === 'light' ? 'dark' : 'light';
    themeProvider.setTheme(newTheme);
  };

  // Update user preferences
  const updatePreferences = (prefs: Partial<UserPreferences>) => {
    themeProvider.setUserPrefs(prefs);
  };

  // Only return theme values after mounting to avoid hydration errors
  if (!isMounted) {
    return {
      ...themeProvider,
      toggleTheme,
      updatePreferences,
      resolvedTheme: 'light' // Default to light during SSR
    };
  }

  // Determine the actual theme applied (in case of 'system' setting)
  const resolvedTheme = themeProvider.theme === 'system'
    ? window.matchMedia('(prefers-color-scheme: dark)').matches
      ? 'dark'
      : 'light'
    : themeProvider.theme;

  return {
    ...themeProvider,
    toggleTheme,
    updatePreferences,
    resolvedTheme
  };
};