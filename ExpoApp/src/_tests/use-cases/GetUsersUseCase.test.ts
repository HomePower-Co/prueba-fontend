import { GetUsersUseCase } from '../../use-cases/GetUsersUseCase';
import { IUserRepository } from '../../interfaces/repositories/IUserRepository';
import { User } from '../../entities/User';

describe('GetUsersUseCase', () => {
  let getUsersUseCase: GetUsersUseCase;
  let mockUserRepository: jest.Mocked<IUserRepository>;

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
        geo: { lat: '40.7128', lng: '-74.0060' },
      },
      company: { name: 'Acme Corp', catchPhrase: 'Making the world better', bs: 'leverage agile frameworks' },
    },
  ];

  beforeEach(() => {
    mockUserRepository = {
      getUsers: jest.fn(),
      getUserById: jest.fn(),
    } as any;

    getUsersUseCase = new GetUsersUseCase(mockUserRepository);
  });

  it('Debe retornar la lista de usuarios desde el repositorio', async () => {
    mockUserRepository.getUsers.mockResolvedValue(mockUsers);

    const result = await getUsersUseCase.execute();

    expect(result).toEqual(mockUsers);
    expect(mockUserRepository.getUsers).toHaveBeenCalledTimes(1);
  });

  it('Debe propagar errores del repositorio', async () => {
    const error = new Error('Repository failed');
    mockUserRepository.getUsers.mockRejectedValue(error);

    await expect(getUsersUseCase.execute()).rejects.toThrow('Repository failed');
  });
});
