import { describe, it, expect, beforeEach } from '@jest/globals';
import { IUserRepository } from '../../../interfaces/repositories/IUserRepository';
import { User } from '../../../entities/User';
import { GetUsersUseCase } from '../../../use-cases/GetUsersUseCase';
import { GetUserByIdUseCase } from '../../../use-cases/GetUserByIdUseCase';

class InMemoryUserRepository implements IUserRepository {
  constructor(private users: User[]) {}
  async getUsers(): Promise<User[]> {
    return [...this.users];
  }
  async getUserById(id: number): Promise<User> {
    const found = this.users.find(u => u.id === id);
    if (!found) throw new Error('Not found');
    return found;
  }
}

describe('Contrato IUserRepository', () => {
  let repo: IUserRepository;
  let getUsers: GetUsersUseCase;
  let getUserById: GetUserByIdUseCase;

  const data: User[] = [
    {
      id: 1,
      name: 'John',
      username: 'john',
      email: 'john@example.com',
      phone: '',
      website: '',
      address: { street: '', suite: '', city: '', zipcode: '', geo: { lat: '0', lng: '0' } },
      company: { name: '', catchPhrase: '', bs: '' },
    },
    {
      id: 2,
      name: 'Jane',
      username: 'jane',
      email: 'jane@example.com',
      phone: '',
      website: '',
      address: { street: '', suite: '', city: '', zipcode: '', geo: { lat: '0', lng: '0' } },
      company: { name: '', catchPhrase: '', bs: '' },
    },
  ];

  beforeEach(() => {
    repo = new InMemoryUserRepository(data);
    getUsers = new GetUsersUseCase(repo);
    getUserById = new GetUserByIdUseCase(repo);
  });

  it('Debe cumplir getUsers() retornando la lista completa', async () => {
    const users = await getUsers.execute();
    expect(users).toHaveLength(2);
    expect(users[0].id).toBe(1);
  });

  it('Debe cumplir getUserById() retornando por id', async () => {
    const user = await getUserById.execute(2);
    expect(user.email).toBe('jane@example.com');
  });

  it('Debe lanzar error si el id no existe', async () => {
    await expect(getUserById.execute(999)).rejects.toThrow('Not found');
  });
});
