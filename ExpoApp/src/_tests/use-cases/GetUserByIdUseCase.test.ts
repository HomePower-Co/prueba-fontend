import { GetUserByIdUseCase } from '../../use-cases/GetUserByIdUseCase';
import { IUserRepository } from '../../interfaces/repositories/IUserRepository';
import { User } from '../../entities/User';

describe('GetUserByIdUseCase', () => {
  let getUserByIdUseCase: GetUserByIdUseCase;
  let mockUserRepository: jest.Mocked<IUserRepository>;

  const mockUser: User = {
    id: 42,
    name: 'Ada Lovelace',
    username: 'ada',
    email: 'ada@example.com',
    phone: '555-000-0000',
    website: 'ada.dev',
    address: { street: 'Analytical St', suite: 'Apt 1', city: 'London', zipcode: 'NW1', geo: { lat: '51.5074', lng: '0.1278' } },
    company: { name: 'Babbage Ltd', catchPhrase: 'First programmer', bs: 'engine calculating' },
  };

  beforeEach(() => {
    mockUserRepository = {
      getUsers: jest.fn(),
      getUserById: jest.fn(),
    } as any;

    getUserByIdUseCase = new GetUserByIdUseCase(mockUserRepository);
  });

  it('Debe retornar el usuario por id desde el repositorio', async () => {
    mockUserRepository.getUserById.mockResolvedValue(mockUser);

    const result = await getUserByIdUseCase.execute(42);

    expect(result).toEqual(mockUser);
    expect(mockUserRepository.getUserById).toHaveBeenCalledWith(42);
  });

  it('Debe propagar errores del repositorio', async () => {
    const error = new Error('User not found');
    mockUserRepository.getUserById.mockRejectedValue(error);

    await expect(getUserByIdUseCase.execute(99)).rejects.toThrow('User not found');
  });
});
