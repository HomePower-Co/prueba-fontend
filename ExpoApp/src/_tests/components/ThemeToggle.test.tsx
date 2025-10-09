import { describe, it, expect, jest } from '@jest/globals';
import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import ThemeToggle from '../../components/ThemeToggle';

describe('ThemeToggle', () => {
  it('Debe renderizar en modo claro (isDark=false) sin errores', () => {
    const { toJSON } = render(<ThemeToggle isDark={false} onPress={() => {}} />);
    expect(toJSON()).toBeTruthy();
  });

  it('Debe renderizar en modo oscuro (isDark=true) sin errores', () => {
    const { toJSON } = render(<ThemeToggle isDark={true} onPress={() => {}} />);
    expect(toJSON()).toBeTruthy();
  });

  it('Debe disparar onPress al tocar el botón', () => {
    const onPress = jest.fn();
    const { getByRole } = render(<ThemeToggle isDark={false} onPress={onPress} />);
    const button = getByRole('button');
    fireEvent.press(button);
    expect(onPress).toHaveBeenCalled();
  });
});
