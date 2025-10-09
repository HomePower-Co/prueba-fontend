import { describe, it, expect, jest } from '@jest/globals';
import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import UserCard from '../../components/UserCard';
import { ThemeProvider } from 'styled-components/native';
import { lightTheme } from '../../shared/theme/Theme';
import { User } from '../../entities/User';

const renderWithTheme = (ui: React.ReactElement) =>
  render(<ThemeProvider theme={lightTheme}>{ui}</ThemeProvider>);

describe('UserCard', () => {
  const user: User = {
    id: 1,
    name: 'John Doe',
    username: 'john',
    email: 'john@example.com',
    phone: '',
    website: '',
    address: { street: '', suite: '', city: '', zipcode: '', geo: { lat: '0', lng: '0' } },
    company: { name: '', catchPhrase: '', bs: '' },
  };

  it('Debe mostrar nombre y email', () => {
    const { getByText } = renderWithTheme(<UserCard user={user} onPress={() => {}} />);

    expect(getByText('John Doe')).toBeTruthy();
    expect(getByText('john@example.com')).toBeTruthy();
  });

  it('Debe disparar onPress al tocar', () => {
    const onPress = jest.fn();
    const { getByText } = renderWithTheme(<UserCard user={user} onPress={onPress} />);

    fireEvent.press(getByText('John Doe'));
    expect(onPress).toHaveBeenCalled();
  });
});
