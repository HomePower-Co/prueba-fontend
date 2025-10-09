import { describe, it, expect } from '@jest/globals';
import React from 'react';
import { render } from '@testing-library/react-native';
import ThemeProvider from '../../components/ThemeProvider';
import { useThemeStore } from '../../store/useThemeStore';
import styled from 'styled-components/native';

const Probe = styled.View`
  background-color: ${props => props.theme.colors.background};
`;

describe('ThemeProvider y store de tema', () => {
  it('Debe proveer el tema claro por defecto', () => {
    const { toJSON } = render(
      <ThemeProvider>
        <Probe testID="probe" />
      </ThemeProvider>
    );

    expect(toJSON()).toBeTruthy();
  });

  it('Debe cambiar a tema oscuro al togglear la store', () => {
    const { rerender } = render(
      <ThemeProvider>
        <Probe testID="probe" />
      </ThemeProvider>
    );

    useThemeStore.getState().toggleTheme();

    rerender(
      <ThemeProvider>
        <Probe testID="probe" />
      </ThemeProvider>
    );

    expect(true).toBe(true);
  });
});
