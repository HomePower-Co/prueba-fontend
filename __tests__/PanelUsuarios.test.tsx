import React from 'react';
import { render } from '@testing-library/react-native';
import PanelUsuarios from '../components/PanelUsuarios';
import { describe, expect, it, jest } from '@jest/globals';

const mockUsers = [
  {
    id: 1,
    name: 'Leanne Graham',
    email: 'sincere@april.biz',
  },
  {
    id: 2,
    name: 'Ervin Howell',
    email: 'shanna@melissa.tv',
  }
];

jest.mock('../store/userStore', () => ({
  useUserStore: () => ({
    data: mockUsers,
    searchInput: '',
    loadingUsers: false,
    setSearchInput: jest.fn(),
    setSelectedUser: jest.fn(),
    setModalVisible: jest.fn(),
  }),
}));

describe('PanelUsuarios', () => {
  it('Debe mostrar los nombres de los usuarios', () => {
    const { getByText } = render(<PanelUsuarios />);
    expect(getByText('👤 Leanne Graham')).toBeTruthy();
    expect(getByText('👤 Ervin Howell')).toBeTruthy();
  });
});
