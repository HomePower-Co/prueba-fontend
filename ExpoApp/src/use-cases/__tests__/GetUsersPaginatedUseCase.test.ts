import { GetUsersPaginatedUseCase } from '../GetUsersPaginatedUseCase';
import { IUserRepository } from '../../interfaces/repositories/IUserRepository';
import { User } from '../../entities/User';

describe('GetUsersPaginatedUseCase', () => {
  let getUsersPaginatedUseCase: GetUsersPaginatedUseCase;
  let mockUserRepository: jest.Mocked<IUserRepository>;

  beforeEach(() => {
    mockUserRepository = {
      getUsers: jest.fn(),
      getUserById: jest.fn(),
    } as any;

    getUsersPaginatedUseCase = new GetUsersPaginatedUseCase(mockUserRepository);
  });

  const mockUsers: User[] = Array.from({ length: 25 }, (_, index) => ({
    id: index + 1,
    name: `User ${index + 1}`,
    username: `user${index + 1}`,
    email: `user${index + 1}@example.com`,
    phone: `123-456-${String(index + 1).padStart(4, '0')}`,
    website: `user${index + 1}.com`,
    address: {
      street: `${index + 1} Main St`,
      suite: `Apt ${index + 1}`,
      city: 'Test City',
      zipcode: '12345',
      geo: {
        lat: '0.0000',
        lng: '0.0000',
      },
    },
    company: {
      name: `Company ${index + 1}`,
      catchPhrase: 'Test catch phrase',
      bs: 'Test bs',
    },
  }));

  describe('execute', () => {
    beforeEach(() => {
      mockUserRepository.getUsers.mockResolvedValue(mockUsers);
    });

    it('Debe retornar la primera página de usuarios', async () => {
      const result = await getUsersPaginatedUseCase.execute({
        page: 1,
        limit: 10,
      });

      expect(result.users).toHaveLength(10);
      expect(result.users[0].id).toBe(1);
      expect(result.users[9].id).toBe(10);
      expect(result.hasMore).toBe(true);
      expect(result.totalCount).toBe(25);
      expect(mockUserRepository.getUsers).toHaveBeenCalledTimes(1);
    });

    it('Debe retornar la segunda página de usuarios', async () => {
      const result = await getUsersPaginatedUseCase.execute({
        page: 2,
        limit: 10,
      });

      expect(result.users).toHaveLength(10);
      expect(result.users[0].id).toBe(11);
      expect(result.users[9].id).toBe(20);
      expect(result.hasMore).toBe(true);
      expect(result.totalCount).toBe(25);
    });

    it('Debe retornar la última página de usuarios con hasMore false', async () => {
      const result = await getUsersPaginatedUseCase.execute({
        page: 3,
        limit: 10,
      });

      expect(result.users).toHaveLength(5);
      expect(result.users[0].id).toBe(21);
      expect(result.users[4].id).toBe(25);
      expect(result.hasMore).toBe(false);
      expect(result.totalCount).toBe(25);
    });

    it('Debe retornar un array vacío cuando la página está más allá de los datos disponibles', async () => {
      const result = await getUsersPaginatedUseCase.execute({
        page: 4,
        limit: 10,
      });

      expect(result.users).toHaveLength(0);
      expect(result.hasMore).toBe(false);
      expect(result.totalCount).toBe(25);
    });

    it('Debe manejar un límite personalizado', async () => {
      const result = await getUsersPaginatedUseCase.execute({
        page: 1,
        limit: 5,
      });

      expect(result.users).toHaveLength(5);
      expect(result.users[0].id).toBe(1);
      expect(result.users[4].id).toBe(5);
      expect(result.hasMore).toBe(true);
      expect(result.totalCount).toBe(25);
    });

    it('Debe manejar un límite mayor que el número total de usuarios', async () => {
      const result = await getUsersPaginatedUseCase.execute({
        page: 1,
        limit: 50,
      });

      expect(result.users).toHaveLength(25);
      expect(result.hasMore).toBe(false);
      expect(result.totalCount).toBe(25);
    });

    it('Debe lanzar un error cuando el repositorio falla', async () => {
      const error = new Error('Repository error');
      mockUserRepository.getUsers.mockRejectedValue(error);

      await expect(
        getUsersPaginatedUseCase.execute({
          page: 1,
          limit: 10,
        })
      ).rejects.toThrow('Repository error');
    });
  });
});
