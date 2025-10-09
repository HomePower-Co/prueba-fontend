import { describe, it, expect, jest, beforeEach, afterEach } from '@jest/globals';
import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import ThemeProvider from '../../components/ThemeProvider';
import { NavigationContainer } from '@react-navigation/native';
import UserDetailsScreen from '../../screens/UserDetailsScreen';
import { Linking } from 'react-native';

const mockUser = {
  id: 1,
  name: 'John Doe',
  username: 'johndoe',
  email: 'john@example.com',
  phone: '123-456-7890',
  website: 'example.com',
  address: { street: 'Main', suite: 'Apt 1', city: 'NY', zipcode: '10001', geo: { lat: '0', lng: '0' } },
  company: { name: 'Acme', catchPhrase: 'Hello', bs: 'Biz' },
};

describe('UserDetailsScreen', () => {
  const originalOpenURL = Linking.openURL;

  beforeEach(() => {
    // @ts-expect-error override
    Linking.openURL = jest.fn();
  });

  afterEach(() => {
    Linking.openURL = originalOpenURL;
    jest.resetAllMocks();
  });

  const renderScreen = () => {
    const route: any = { params: { user: mockUser } };
    const navigation: any = { navigate: jest.fn() };

    return render(
      <NavigationContainer>
        <ThemeProvider>
          <UserDetailsScreen route={route} navigation={navigation} />
        </ThemeProvider>
      </NavigationContainer>
    );
  };

  it('Debe renderizar datos básicos del usuario', () => {
    const { getByText } = renderScreen();

    expect(getByText('John Doe')).toBeTruthy();
    expect(getByText('@johndoe')).toBeTruthy();
    expect(getByText('Información de Contacto')).toBeTruthy();
    expect(getByText('Empresa')).toBeTruthy();
  });

  it('Debe abrir email al tocar el enlace', () => {
    const { getByText } = renderScreen();

    const emailLink = getByText('john@example.com');
    fireEvent.press(emailLink);

    expect(Linking.openURL).toHaveBeenCalledWith('mailto:john@example.com');
  });

  it('Debe abrir teléfono al tocar el enlace', () => {
    const { getByText } = renderScreen();

    const phoneLink = getByText('123-456-7890');
    fireEvent.press(phoneLink);

    expect(Linking.openURL).toHaveBeenCalledWith('tel:123-456-7890');
  });

  it('Debe abrir website al tocar el enlace', () => {
    const { getByText } = renderScreen();

    const websiteLink = getByText('example.com');
    fireEvent.press(websiteLink);

    expect(Linking.openURL).toHaveBeenCalledWith('https://example.com');
  });
});
