import { describe, it, expect, beforeEach, afterEach } from '@jest/globals';
import React from 'react';
import { render, fireEvent, act } from '@testing-library/react-native';
import AppNavigator from '../../navigation/AppNavigator';
import { useThemeStore } from '../../store/useThemeStore';
import ThemeProvider from '../../components/ThemeProvider';

const mockUsers = [
  { id: 1, name: 'User 1', username: 'user1', email: 'user1@example.com', phone: '', website: '', address: { street: '', suite: '', city: '', zipcode: '', geo: { lat: '0', lng: '0' } }, company: { name: '', catchPhrase: '', bs: '' } },
  { id: 2, name: 'User 2', username: 'user2', email: 'user2@example.com', phone: '', website: '', address: { street: '', suite: '', city: '', zipcode: '', geo: { lat: '0', lng: '0' } }, company: { name: '', catchPhrase: '', bs: '' } },
  { id: 3, name: 'User 3', username: 'user3', email: 'user3@example.com', phone: '', website: '', address: { street: '', suite: '', city: '', zipcode: '', geo: { lat: '0', lng: '0' } }, company: { name: '', catchPhrase: '', bs: '' } },
];

describe('AppNavigator', () => {
  const originalFetch = global.fetch;

  beforeEach(() => {
    // @ts-expect-error override
    global.fetch = jest.fn().mockResolvedValue({ ok: true, json: async () => mockUsers });
    useThemeStore.getState().setTheme(false);
  });

  afterEach(() => {
    global.fetch = originalFetch;
    // @ts-expect-error override
    jest.resetAllMocks();
  });

  it('Debe renderizar la pantalla de lista de usuarios por defecto', async () => {
    const { findByText } = render(
      <ThemeProvider>
        <AppNavigator />
      </ThemeProvider>
    );
    expect(await findByText('User 1')).toBeTruthy();
  });

  it('Debe permitir alternar el tema desde el header', async () => {
    const { findByRole } = render(
      <ThemeProvider>
        <AppNavigator />
      </ThemeProvider>
    );
    const before = useThemeStore.getState().isDarkMode;
    const button = await findByRole('button');

    act(() => {
      fireEvent.press(button);
    });

    const after = useThemeStore.getState().isDarkMode;
    expect(after).toBe(!before);
  });
});
