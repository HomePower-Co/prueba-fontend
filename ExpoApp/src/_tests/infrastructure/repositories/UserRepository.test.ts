import { UserRepository } from '../../../infrastructure/repositories/UserRepository';
import { API_CONFIG } from '../../../shared/constants';

describe('UserRepository', () => {
  let repository: UserRepository;
  const originalFetch = global.fetch;

  beforeEach(() => {
    repository = new UserRepository();
    // @ts-expect-error override fetch
    global.fetch = jest.fn();
  });

  afterEach(() => {
    global.fetch = originalFetch;
    jest.resetAllMocks();
  });

  describe('getUsers', () => {
    it('Debe obtener y adaptar usuarios correctamente', async () => {
      const apiUsers = [
        { id: 1, name: 'John', username: 'john', email: 'john@example.com', phone: '', website: '', address: { street: '', suite: '', city: '', zipcode: '', geo: { lat: '0', lng: '0' } }, company: { name: '', catchPhrase: '', bs: '' } },
      ];

      // @ts-expect-error mock fetch
      global.fetch.mockResolvedValue({ ok: true, json: async () => apiUsers });

      const users = await repository.getUsers();

      expect(global.fetch).toHaveBeenCalledWith(`${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.USERS}`);
      expect(users[0].id).toBe(1);
      expect(users[0].name).toBe('John');
    });

    it('Debe lanzar error cuando response.ok es false', async () => {
      // @ts-expect-error mock fetch
      global.fetch.mockResolvedValue({ ok: false, status: 500 });

      await expect(repository.getUsers()).rejects.toThrow('HTTP error! status: 500');
    });

    it('Debe propagar errores de red', async () => {
      const networkError = new Error('Network down');
      // @ts-expect-error mock fetch
      global.fetch.mockRejectedValue(networkError);

      await expect(repository.getUsers()).rejects.toThrow('Network down');
    });
  });

  describe('getUserById', () => {
    it('Debe obtener y adaptar un usuario por id', async () => {
      const apiUser = { id: 2, name: 'Jane', username: 'jane', email: 'jane@example.com', phone: '', website: '', address: { street: '', suite: '', city: '', zipcode: '', geo: { lat: '0', lng: '0' } }, company: { name: '', catchPhrase: '', bs: '' } };
      // @ts-expect-error mock fetch
      global.fetch.mockResolvedValue({ ok: true, json: async () => apiUser });

      const user = await repository.getUserById(2);

      expect(global.fetch).toHaveBeenCalledWith(`${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINTS.USER_BY_ID(2)}`);
      expect(user.id).toBe(2);
      expect(user.name).toBe('Jane');
    });

    it('Debe lanzar error cuando response.ok es false', async () => {
      // @ts-expect-error mock fetch
      global.fetch.mockResolvedValue({ ok: false, status: 404 });

      await expect(repository.getUserById(999)).rejects.toThrow('HTTP error! status: 404');
    });

    it('Debe propagar errores de red', async () => {
      const networkError = new Error('Timeout');
      // @ts-expect-error mock fetch
      global.fetch.mockRejectedValue(networkError);

      await expect(repository.getUserById(1)).rejects.toThrow('Timeout');
    });
  });
});
