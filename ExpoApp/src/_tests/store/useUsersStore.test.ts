import { act } from '@testing-library/react-native';
import { useUsersStore } from '../../store/useUsersStore';
import { User } from '../../entities/User';

const resetStore = () => {
  const { resetPagination, setSearchTerm, setError, setLoading, clearSelectedUser } = useUsersStore.getState();
  resetPagination();
  setSearchTerm('');
  setError(null);
  setLoading(false);
  clearSelectedUser();
};

describe('useUsersStore', () => {
  const originalFetch = global.fetch;

  const buildUsers = (n: number): User[] => Array.from({ length: n }, (_, i) => ({
    id: i + 1,
    name: `User ${i + 1}`,
    username: `user${i + 1}`,
    email: `user${i + 1}@example.com`,
    phone: '',
    website: '',
    address: { street: '', suite: '', city: '', zipcode: '', geo: { lat: '0', lng: '0' } },
    company: { name: '', catchPhrase: '', bs: '' },
  }));

  beforeEach(() => {
    // @ts-expect-error override fetch
    global.fetch = jest.fn();
    resetStore();
  });

  afterEach(() => {
    global.fetch = originalFetch;
    jest.resetAllMocks();
  });

  it('fetchUsers carga y pagina usuarios desde la API', async () => {
    const apiUsers = buildUsers(25);
    // @ts-expect-error mock fetch
    global.fetch.mockResolvedValue({ ok: true, json: async () => apiUsers });

    await act(async () => {
      await useUsersStore.getState().fetchUsers();
    });

    const state = useUsersStore.getState();
    expect(state.allUsers).toHaveLength(25);
    expect(state.users.length).toBeGreaterThan(0);
    expect(state.hasMore).toBe(true);
    expect(state.loading).toBe(false);
  });

  it('loadMoreUsers agrega la siguiente página', async () => {
    const apiUsers = buildUsers(25);
    // @ts-expect-error mock fetch
    global.fetch.mockResolvedValue({ ok: true, json: async () => apiUsers });

    await act(async () => {
      await useUsersStore.getState().fetchUsers();
    });

    await act(async () => {
      await useUsersStore.getState().loadMoreUsers();
    });

    const state = useUsersStore.getState();
    expect(state.users.length).toBeGreaterThan(0);
    expect(state.currentPage).toBe(2);
    expect(state.hasMore).toBe(true);
  });

  it('setters y selección de usuario funcionan', () => {
    const { setSearchTerm, selectUser, clearSelectedUser, setError, setLoading } = useUsersStore.getState();

    act(() => {
      setSearchTerm('john');
      setError('oops');
      setLoading(true);
      selectUser({
        id: 1,
        name: 'John',
        username: 'john',
        email: 'john@example.com',
        phone: '',
        website: '',
        address: { street: '', suite: '', city: '', zipcode: '', geo: { lat: '0', lng: '0' } },
        company: { name: '', catchPhrase: '', bs: '' },
      });
    });

    const state = useUsersStore.getState();
    expect(state.searchTerm).toBe('john');
    expect(state.error).toBe('oops');
    expect(state.loading).toBe(true);
    expect(state.selectedUser?.name).toBe('John');

    act(() => {
      clearSelectedUser();
    });

    expect(useUsersStore.getState().selectedUser).toBeNull();
  });

  it('getFilteredUsers busca sobre allUsers cuando hay searchTerm', async () => {
    const apiUsers = buildUsers(5);
    apiUsers[1].name = 'Alice';
    apiUsers[2].email = 'bob@example.com';
    // @ts-expect-error mock fetch
    global.fetch.mockResolvedValue({ ok: true, json: async () => apiUsers });

    await act(async () => {
      await useUsersStore.getState().fetchUsers();
    });

    act(() => {
      useUsersStore.getState().setSearchTerm('bob');
    });

    const filtered = useUsersStore.getState().getFilteredUsers();
    expect(filtered.map(u => u.email)).toContain('bob@example.com');
  });

  it('maneja errores en fetchUsers', async () => {
    // @ts-expect-error mock fetch
    global.fetch.mockRejectedValue(new Error('Network error'));

    await act(async () => {
      await useUsersStore.getState().fetchUsers();
    });

    const state = useUsersStore.getState();
    expect(state.loading).toBe(false);
    expect(state.error).toBe('Network error');
  });
});
