import { describe, it, expect, jest, beforeEach, afterEach } from '@jest/globals';
import React from 'react';
import { render, fireEvent, act } from '@testing-library/react-native';
import UsersListScreen from '../../screens/UsersListScreen';
import ThemeProvider from '../../components/ThemeProvider';
import { NavigationContainer } from '@react-navigation/native';
import { useUsersStore } from '../../store/useUsersStore';

const renderScreen = () => {
  const navigate = jest.fn();
  const navigation: any = { navigate };

  const utils = render(
    <NavigationContainer>
      <ThemeProvider>
        <UsersListScreen navigation={navigation} />
      </ThemeProvider>
    </NavigationContainer>
  );

  return { ...utils, navigate };
};

describe('UsersListScreen', () => {
  const originalFetch = global.fetch;
  const buildUsers = (n: number) => Array.from({ length: n }, (_, i) => ({
    id: i + 1,
    name: `User ${i + 1}`,
    username: `user${i + 1}`,
    email: `user${i + 1}@example.com`,
    phone: '',
    website: '',
    address: { street: '', suite: '', city: '', zipcode: '', geo: { lat: '0', lng: '0' } },
    company: { name: '', catchPhrase: '', bs: '' },
  }));

  beforeEach(() => {
    // @ts-expect-error override
    global.fetch = jest.fn();
    const { resetPagination, setSearchTerm, setError, setLoading, clearSelectedUser } = useUsersStore.getState();
    resetPagination();
    setSearchTerm('');
    setError(null);
    setLoading(false);
    clearSelectedUser();
  });

  afterEach(() => {
    global.fetch = originalFetch;
    jest.resetAllMocks();
  });

  it('Debe renderizar lista inicial con datos de la API', async () => {
    // 25 usuarios para probar paginación
    // @ts-expect-error mock fetch
    global.fetch.mockResolvedValue({ ok: true, json: async () => buildUsers(25) });

    const { findByText } = renderScreen();

    expect(await findByText('User 1')).toBeTruthy();
  });

  it('Debe filtrar por search term', async () => {
    // @ts-expect-error mock fetch
    global.fetch.mockResolvedValue({ ok: true, json: async () => buildUsers(10) });

    const { findByPlaceholderText, queryByText } = renderScreen();

    const input = await findByPlaceholderText('Buscar usuarios...');

    act(() => {
      fireEvent.changeText(input, 'User 3');
    });

    expect(queryByText('User 3')).toBeTruthy();
    expect(queryByText('User 1')).toBeNull();
  });

  it('Debe mostrar estado vacío cuando no hay usuarios', async () => {
    // @ts-expect-error mock fetch
    global.fetch.mockResolvedValue({ ok: true, json: async () => [] });

    const { findByText } = renderScreen();

    expect(await findByText('No se encontraron usuarios')).toBeTruthy();
  });

  it('Debe mostrar error y reintentar al presionar el botón', async () => {
    // @ts-expect-error mock fetch
    (global.fetch as jest.Mock).mockRejectedValueOnce(new Error('Network error'));
    // @ts-expect-error mock fetch
    (global.fetch as jest.Mock).mockResolvedValueOnce({ ok: true, json: async () => [] });

    const { findByText, getByText } = renderScreen();

    const errorText = await findByText('Network error');
    expect(errorText).toBeTruthy();

    const retryButton = getByText('Reintentar');
    fireEvent.press(retryButton);

    expect(await findByText('No se encontraron usuarios')).toBeTruthy();
    expect((global.fetch as jest.Mock).mock.calls.length).toBe(2);
  });
});
