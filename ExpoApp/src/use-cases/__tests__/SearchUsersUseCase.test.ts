import { SearchUsersUseCase } from '../SearchUsersUseCase';
import { User } from '../../entities/User';

describe('SearchUsersUseCase', () => {
  let searchUsersUseCase: SearchUsersUseCase;

  beforeEach(() => {
    searchUsersUseCase = new SearchUsersUseCase();
  });

  const mockUsers: User[] = [
    {
      id: 1,
      name: 'John Doe',
      username: 'johndoe',
      email: 'john@example.com',
      phone: '123-456-7890',
      website: 'johndoe.com',
      address: {
        street: '123 Main St',
        suite: 'Apt 1',
        city: 'New York',
        zipcode: '10001',
        geo: {
          lat: '40.7128',
          lng: '-74.0060',
        },
      },
      company: {
        name: 'Acme Corp',
        catchPhrase: 'Making the world better',
        bs: 'leverage agile frameworks',
      },
    },
    {
      id: 2,
      name: 'Jane Smith',
      username: 'janesmith',
      email: 'jane@example.com',
      phone: '098-765-4321',
      website: 'janesmith.com',
      address: {
        street: '456 Oak Ave',
        suite: 'Suite 2',
        city: 'Los Angeles',
        zipcode: '90210',
        geo: {
          lat: '34.0522',
          lng: '-118.2437',
        },
      },
      company: {
        name: 'Tech Solutions',
        catchPhrase: 'Innovation at its finest',
        bs: 'revolutionize next-generation platforms',
      },
    },
    {
      id: 3,
      name: 'Bob Johnson',
      username: 'bobjohnson',
      email: 'bob.johnson@test.com',
      phone: '555-123-4567',
      website: 'bobjohnson.net',
      address: {
        street: '789 Pine St',
        suite: 'Unit 3',
        city: 'Chicago',
        zipcode: '60601',
        geo: {
          lat: '41.8781',
          lng: '-87.6298',
        },
      },
      company: {
        name: 'Digital Innovations',
        catchPhrase: 'Building the future',
        bs: 'synergize scalable solutions',
      },
    },
  ];

  describe('execute', () => {
    it('Debe retornar todos los usuarios cuando el término de búsqueda es vacío', () => {
      const result = searchUsersUseCase.execute(mockUsers, '');
      expect(result).toEqual(mockUsers);
    });

    it('Debe retornar todos los usuarios cuando el término de búsqueda es solo espacios', () => {
      const result = searchUsersUseCase.execute(mockUsers, '   ');
      expect(result).toEqual(mockUsers);
    });

    it('Debe filtrar usuarios por nombre (insensible a mayúsculas/minúsculas)', () => {
      const result = searchUsersUseCase.execute(mockUsers, 'john');
      expect(result).toHaveLength(2);
      expect(result[0].name).toBe('John Doe');
      expect(result[1].name).toBe('Bob Johnson');
    });

    it('Debe filtrar usuarios por email (insensible a mayúsculas/minúsculas)', () => {
      const result = searchUsersUseCase.execute(mockUsers, 'example.com');
      expect(result).toHaveLength(2);
      expect(result[0].email).toBe('john@example.com');
      expect(result[1].email).toBe('jane@example.com');
    });

    it('Debe filtrar usuarios por username (insensible a mayúsculas/minúsculas)', () => {
      const result = searchUsersUseCase.execute(mockUsers, 'jane');
      expect(result).toHaveLength(1);
      expect(result[0].username).toBe('janesmith');
    });

    it('Debe retornar un array vacío cuando no hay usuarios que coincidan con el término de búsqueda', () => {
      const result = searchUsersUseCase.execute(mockUsers, 'nonexistent');
      expect(result).toEqual([]);
    });

    it('Debe manejar coincidencias parciales', () => {
      const result = searchUsersUseCase.execute(mockUsers, 'doe');
      expect(result).toHaveLength(1);
      expect(result[0].name).toBe('John Doe');
    });

    it('Debe retornar un array vacío cuando el array de usuarios está vacío', () => {
      const result = searchUsersUseCase.execute([], 'test');
      expect(result).toEqual([]);
    });
  });
});
