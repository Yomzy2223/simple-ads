'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';

// ===================================
// THEME TYPES
// ===================================

type Theme = 'light' | 'dark' | 'system';

interface ThemeContextType {
  theme: Theme;
  resolvedTheme: 'light' | 'dark';
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
}

// ===================================
// CREATE CONTEXT
// ===================================

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

// ===================================
// THEME PROVIDER COMPONENT
// ===================================

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  // Lazy initialize theme from localStorage
  const [theme, setThemeState] = useState<Theme>(() => {
    if (typeof window !== 'undefined') {
      return (localStorage.getItem('theme') as Theme) || 'system';
    }
    return 'system';
  });

  // Lazy initialize resolved theme
  const [resolvedTheme, setResolvedTheme] = useState<'light' | 'dark'>(() => {
    if (typeof window !== 'undefined') {
      const currentTheme = (localStorage.getItem('theme') as Theme) || 'system';
      if (currentTheme === 'system') {
        return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
      }
      return currentTheme as 'light' | 'dark';
    }
    return 'light';
  });

  // Resolve system theme and update DOM
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

    const updateResolvedTheme = () => {
      const newResolvedTheme =
        theme === 'system'
          ? mediaQuery.matches
            ? 'dark'
            : 'light'
          : (theme as 'light' | 'dark');

      setResolvedTheme(newResolvedTheme);
      
      const root = document.documentElement;
      root.classList.remove('light', 'dark');
      root.classList.add(newResolvedTheme);
    };

    // Initial update is handled by lazy state, but we need to ensure DOM is synced
    // and listeners are set up.
    // We call it here to ensure DOM sync if something changed or if it's the first effect run.
    updateResolvedTheme();

    mediaQuery.addEventListener('change', updateResolvedTheme);
    return () => mediaQuery.removeEventListener('change', updateResolvedTheme);
  }, [theme]);

  /**
   * Set theme and save to localStorage
   */
  const setTheme = (newTheme: Theme) => {
    setThemeState(newTheme);
    localStorage.setItem('theme', newTheme);
  };

  /**
   * Toggle between light and dark
   */
  const toggleTheme = () => {
    setThemeState((prev) => {
      // If system, we need to know what it currently resolves to
      if (prev === 'system') {
        return resolvedTheme === 'light' ? 'dark' : 'light';
      }
      return prev === 'light' ? 'dark' : 'light';
    });
  };

  // Update localStorage when theme changes via toggle/set
  useEffect(() => {
    if (theme !== 'system') {
      localStorage.setItem('theme', theme);
    } else {
      localStorage.removeItem('theme');
    }
  }, [theme]);

  const value: ThemeContextType = {
    theme,
    resolvedTheme,
    setTheme,
    toggleTheme,
  };

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

// ===================================
// HOOK TO USE THEME CONTEXT
// ===================================

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
