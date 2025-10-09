import { Theme } from '../theme/Theme';

export interface ThemeState {
  isDarkMode: boolean;
  theme: Theme;
}

export interface ThemeActions {
  toggleTheme: () => void;
  setTheme: (isDark: boolean) => void;
}

export type ThemeStore = ThemeState & ThemeActions;
