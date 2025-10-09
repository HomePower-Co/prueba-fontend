import { UserAdapter } from '../UserAdapter';
import { ApiUserResponse } from '../../infrastructure/api/ApiTypes';

describe('UserAdapter', () => {
  const mockApiUser: ApiUserResponse = {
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

  describe('fromApiResponse', () => {
    it('Debe transformar un usuario API en un usuario de dominio', () => {
      const result = UserAdapter.fromApiResponse(mockApiUser);

      expect(result).toEqual({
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
      });
    });

    it('Debe manejar diferentes datos de usuario', () => {
      const differentApiUser: ApiUserResponse = {
        id: 2,
        name: 'Jane Smith',
        username: 'janesmith',
        email: 'jane@test.com',
        phone: '555-123-4567',
        website: 'janesmith.com',
        address: {
          street: '123 Main St',
          suite: 'Suite 100',
          city: 'New York',
          zipcode: '10001',
          geo: {
            lat: '40.7128',
            lng: '-74.0060',
          },
        },
        company: {
          name: 'Tech Solutions Inc',
          catchPhrase: 'Innovation at its finest',
          bs: 'revolutionize next-generation platforms',
        },
      };

      const result = UserAdapter.fromApiResponse(differentApiUser);

      expect(result.id).toBe(2);
      expect(result.name).toBe('Jane Smith');
      expect(result.email).toBe('jane@test.com');
      expect(result.address.city).toBe('New York');
      expect(result.company.name).toBe('Tech Solutions Inc');
    });
  });

  describe('fromApiResponseList', () => {
    it('Debe transformar un array de usuarios API en un array de usuarios de dominio', () => {
      const mockApiUsers = [mockApiUser, { ...mockApiUser, id: 2, name: 'Jane Doe' }];
      
      const result = UserAdapter.fromApiResponseList(mockApiUsers);

      expect(result).toHaveLength(2);
      expect(result[0].id).toBe(1);
      expect(result[0].name).toBe('John Doe');
      expect(result[1].id).toBe(2);
      expect(result[1].name).toBe('Jane Doe');
    });

    it('Debe retornar un array vacío cuando la entrada está vacía', () => {
      const result = UserAdapter.fromApiResponseList([]);

      expect(result).toEqual([]);
    });

    it('Debe manejar un usuario en el array', () => {
      const result = UserAdapter.fromApiResponseList([mockApiUser]);

      expect(result).toHaveLength(1);
      expect(result[0].id).toBe(1);
      expect(result[0].name).toBe('John Doe');
    });
  });
});
