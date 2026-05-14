import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { useColorScheme } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { darkTheme, lightTheme } from './tokens';

const THEME_KEY = 'mrn:theme';
const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const systemScheme = useColorScheme();
  const [preference, setPreference] = useState('system');

  useEffect(() => {
    AsyncStorage.getItem(THEME_KEY).then((value) => {
      if (value) {
        setPreference(value);
      }
    });
  }, []);

  const theme = useMemo(() => {
    const resolved = preference === 'system' ? systemScheme : preference;
    return resolved === 'dark' ? darkTheme : lightTheme;
  }, [preference, systemScheme]);

  const updatePreference = async (value) => {
    setPreference(value);
    await AsyncStorage.setItem(THEME_KEY, value);
  };

  const value = useMemo(
    () => ({
      theme,
      preference,
      setPreference: updatePreference
    }),
    [theme, preference]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return ctx;
}
