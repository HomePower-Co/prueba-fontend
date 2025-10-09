import React from 'react';
import { ThemeProvider as StyledThemeProvider } from 'styled-components/native';
import { useThemeStore } from '../store/useThemeStore';

interface Props {
  children: React.ReactNode;
}

const ThemeProvider: React.FC<Props> = ({ children }) => {
  const { theme } = useThemeStore();
  return <StyledThemeProvider theme={theme}>{children}</StyledThemeProvider>;
};

export default ThemeProvider;

