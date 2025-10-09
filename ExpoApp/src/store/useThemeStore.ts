import { create } from 'zustand';
import { ThemeStore } from '../shared/types/ThemeStore';
import { lightTheme, darkTheme } from '../shared/theme/Theme';

export const useThemeStore = create<ThemeStore>((set, get) => ({
  isDarkMode: false,
  theme: lightTheme,

  toggleTheme: () => {
    const { isDarkMode } = get();
    const newIsDarkMode = !isDarkMode;
    set({
      isDarkMode: newIsDarkMode,
      theme: newIsDarkMode ? darkTheme : lightTheme,
    });
  },

  setTheme: (isDark: boolean) => {
    set({
      isDarkMode: isDark,
      theme: isDark ? darkTheme : lightTheme,
    });
  },
}));
