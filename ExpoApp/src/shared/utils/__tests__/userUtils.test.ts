import { formatAddress, transformUserToListItem } from '../userUtils';
import { User } from '../../../entities/User';

describe('userUtils', () => {
  const mockUser: User = {
    id: 1,
    name: 'John Doe',
    username: 'johndoe',
    email: 'john@example.com',
    phone: '1-770-736-8031 x56442',
    website: 'hildegard.org',
    address: {
      street: 'Kulas Light',
      suite: 'Apt. 556',
      city: 'Gwenborough',
      zipcode: '92998-3874',
      geo: {
        lat: '-37.3159',
        lng: '81.1496',
      },
    },
    company: {
      name: 'Romaguera-Crona',
      catchPhrase: 'Multi-layered client-server neural-net',
      bs: 'harness real-time e-markets',
    },
  };


  describe('formatAddress', () => {
    it('Debe formatear una dirección completa', () => {
      const result = formatAddress(mockUser.address);
      expect(result).toBe('Kulas Light, Apt. 556\nGwenborough, 92998-3874');
    });

    it('Debe manejar una dirección con diferentes datos', () => {
      const differentAddress = {
        street: '123 Main St',
        suite: 'Suite 100',
        city: 'New York',
        zipcode: '10001',
        geo: {
          lat: '40.7128',
          lng: '-74.0060',
        },
      };

      const result = formatAddress(differentAddress);
      expect(result).toBe('123 Main St, Suite 100\nNew York, 10001');
    });

    it('Debe manejar una dirección con suite vacía', () => {
      const addressWithoutSuite = {
        ...mockUser.address,
        suite: '',
      };

      const result = formatAddress(addressWithoutSuite);
      expect(result).toBe('Kulas Light, \nGwenborough, 92998-3874');
    });
  });

  describe('transformUserToListItem', () => {
    it('Debe transformar un usuario a formato de lista', () => {
      const result = transformUserToListItem(mockUser);

      expect(result).toEqual({
        id: 1,
        name: 'John Doe',
        email: 'john@example.com',
        avatar: 'https://ui-avatars.com/api/?name=JD&background=007AFF&color=ffffff&size=100',
      });
    });

    it('Debe generar la URL de avatar correcta para un nombre único', () => {
      const userWithSingleName = {
        ...mockUser,
        name: 'John',
      };

      const result = transformUserToListItem(userWithSingleName);
      expect(result.avatar).toBe('https://ui-avatars.com/api/?name=J&background=007AFF&color=ffffff&size=100');
    });

    it('Debe generar la URL de avatar correcta para múltiples nombres', () => {
      const userWithMultipleNames = {
        ...mockUser,
        name: 'John Michael Doe',
      };

      const result = transformUserToListItem(userWithMultipleNames);
      expect(result.avatar).toBe('https://ui-avatars.com/api/?name=JM&background=007AFF&color=ffffff&size=100');
    });

    it('Debe manejar un usuario con nombre vacío', () => {
      const userWithEmptyName = {
        ...mockUser,
        name: '',
      };

      const result = transformUserToListItem(userWithEmptyName);
      expect(result.avatar).toBe('https://ui-avatars.com/api/?name=&background=007AFF&color=ffffff&size=100');
    });
  });
});
