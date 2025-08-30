'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { doc, setDoc, getDoc } from 'firebase/firestore';
import { useFirebase } from './FirebaseProvider';

type Theme = 'light' | 'dark' | 'system';

interface ThemeContextType {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  resolvedTheme: 'light' | 'dark';
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const { db, isInitialized } = useFirebase();
  const [theme, setTheme] = useState<Theme>('system');
  const [resolvedTheme, setResolvedTheme] = useState<'light' | 'dark'>('light');

  useEffect(() => {
    const loadTheme = async () => {
      if (!db || !isInitialized) return;
      
      try {
        const themeDoc = await getDoc(doc(db, 'settings', 'theme'));
        if (themeDoc.exists()) {
          const stored = themeDoc.data().value as Theme;
          setTheme(stored);
        }
      } catch (error) {
        console.error('Error loading theme from Firestore:', error);
        // Fallback to system theme
        setTheme('system');
      }
    };

    if (isInitialized) {
      loadTheme();
    }
  }
  )

  useEffect(() => {
    const saveTheme = async () => {
      if (!db || !isInitialized) return;
      
      try {
        await setDoc(doc(db, 'settings', 'theme'), {
          value: theme,
          updatedAt: new Date()
        });
      } catch (error) {
        console.error('Error saving theme to Firestore:', error);
      }
    };

    if (isInitialized && theme) {
      saveTheme();
    }
    
    if (theme === 'system') {
      const systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
      setResolvedTheme(systemTheme);
    } else {
      setResolvedTheme(theme);
    }
  }
  )

  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.remove('light', 'dark');
    root.classList.add(resolvedTheme);
  }, [resolvedTheme]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme, resolvedTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}