import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import SearchBar from '../../components/SearchBar';
import { ThemeProvider } from 'styled-components/native';
import { lightTheme } from '../../shared/theme/Theme';

const renderWithTheme = (ui: React.ReactElement) =>
  render(<ThemeProvider theme={lightTheme}>{ui}</ThemeProvider>);

describe('SearchBar', () => {
  it('Debe renderizar con placeholder por defecto y valor controlado', () => {
    const { getByPlaceholderText } = renderWithTheme(
      <SearchBar value="" onChangeText={() => {}} />
    );

    const input = getByPlaceholderText('Buscar usuarios...');
    expect(input).toBeTruthy();
  });

  it('Debe disparar onChangeText al escribir', () => {
    const handleChange = jest.fn();
    const { getByPlaceholderText } = renderWithTheme(
      <SearchBar value="" onChangeText={handleChange} />
    );

    const input = getByPlaceholderText('Buscar usuarios...');
    fireEvent.changeText(input, 'john');

    expect(handleChange).toHaveBeenCalledWith('john');
  });
});
