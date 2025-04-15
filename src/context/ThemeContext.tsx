"use client";

import type React from "react";
import { createContext, useContext, useState, useEffect } from "react";
import { useColorScheme } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

type ThemeType = "light" | "dark" | "system";

interface ThemeColors {
  background: string;
  card: string;
  text: string;
  border: string;
  primary: string;
  error: string;
  buttonText: string;
}

interface ThemeContextType {
  theme: {
    colors: ThemeColors;
  };
  themeType: ThemeType;
  setThemeType: (theme: ThemeType) => void;
  toggleTheme: () => void;
  isDark: boolean;
}

const lightColors: ThemeColors = {
  background: "#F8F9FA",
  card: "#FFFFFF",
  text: "#212529",
  border: "#E9ECEF",
  primary: "#5C7CFA",
  error: "#FA5252",
  buttonText: "#FFFFFF",
};

const darkColors: ThemeColors = {
  background: "#121212",
  card: "#1E1E1E",
  text: "#E9ECEF",
  border: "#2D2D2D",
  primary: "#748FFC",
  error: "#FF6B6B",
  buttonText: "#FFFFFF",
};

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const systemColorScheme = useColorScheme();
  const [themeType, setThemeType] = useState<ThemeType>("system");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Load saved theme preference
    const loadTheme = async () => {
      try {
        const savedTheme = await AsyncStorage.getItem("themeType");
        if (savedTheme) {
          setThemeType(savedTheme as ThemeType);
        }
      } catch (error) {
        console.error("Failed to load theme preference:", error);
      } finally {
        setIsLoading(false);
      }
    };

    loadTheme();
  }, []);

  // Save theme preference when it changes
  useEffect(() => {
    if (!isLoading) {
      AsyncStorage.setItem("themeType", themeType).catch((error) => {
        console.error("Failed to save theme preference:", error);
      });
    }
  }, [themeType, isLoading]);

  const isDark =
    themeType === "dark" ||
    (themeType === "system" && systemColorScheme === "dark");

  const theme = {
    colors: isDark ? darkColors : lightColors,
  };

  const toggleTheme = () => {
    setThemeType(isDark ? "light" : "dark");
  };

  return (
    <ThemeContext.Provider
      value={{ theme, themeType, setThemeType, toggleTheme, isDark }}
    >
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
};
