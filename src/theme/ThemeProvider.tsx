import { createContext, useContext, useMemo, type ReactNode } from 'react';
import { useAppSelector } from '../store/hooks';
import { darkColors, lightColors, type ThemeColors } from './colors';
import { fonts } from './typography';

type ThemeContextValue = {
  colors: ThemeColors;
  fonts: typeof fonts;
  isDark: boolean;
};

const ThemeContext = createContext<ThemeContextValue>({
  colors: lightColors,
  fonts,
  isDark: false,
});

export function AppThemeProvider({ children }: { children: ReactNode }) {
  const preference = useAppSelector((state) => state.profile.profile.themePreference);
  const value = useMemo<ThemeContextValue>(
    () => ({
      colors: preference === 'dark' ? darkColors : lightColors,
      fonts,
      isDark: preference === 'dark',
    }),
    [preference],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useAppTheme(): ThemeContextValue {
  return useContext(ThemeContext);
}
