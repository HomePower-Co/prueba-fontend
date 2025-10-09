import { create } from 'zustand';
import { UsersStore } from '../shared/types/Store';
import { User } from '../entities/User';
import { GetUsersUseCase } from '../use-cases/GetUsersUseCase';
import { GetUsersPaginatedUseCase } from '../use-cases/GetUsersPaginatedUseCase';
import { SearchUsersUseCase } from '../use-cases/SearchUsersUseCase';
import { UserRepository } from '../infrastructure/repositories/UserRepository';
import { PAGINATION_CONFIG } from '../shared/constants/Pagination';

// Dependency injection
const userRepository = new UserRepository();
const getUsersUseCase = new GetUsersUseCase(userRepository);
const getUsersPaginatedUseCase = new GetUsersPaginatedUseCase(userRepository);
const searchUsersUseCase = new SearchUsersUseCase();

export const useUsersStore = create<UsersStore>((set, get) => ({
  // Initial state
  users: [],
  allUsers: [], // Cache de todos los usuarios
  selectedUser: null,
  loading: false,
  loadingMore: false,
  error: null,
  searchTerm: '',
  currentPage: PAGINATION_CONFIG.INITIAL_PAGE,
  hasMore: true,
  totalCount: 0,

  // Actions
  fetchUsers: async () => {
    set({ loading: true, error: null, currentPage: PAGINATION_CONFIG.INITIAL_PAGE });
    try {
      const { allUsers } = get();
      
      // Si no tenemos usuarios en cache, los cargamos
      if (allUsers.length === 0) {
        const allUsersFromApi = await getUsersUseCase.execute();
        set({ allUsers: allUsersFromApi, totalCount: allUsersFromApi.length });
        
        // Paginamos localmente
        const startIndex = 0;
        const endIndex = PAGINATION_CONFIG.DEFAULT_PAGE_SIZE;
        const paginatedUsers = allUsersFromApi.slice(startIndex, endIndex);
        const hasMore = endIndex < allUsersFromApi.length;
        
        
        set({ 
          users: paginatedUsers,
          loading: false,
          hasMore,
        });
      } else {
        // Si ya tenemos usuarios en cache, paginamos localmente
        const startIndex = 0;
        const endIndex = PAGINATION_CONFIG.DEFAULT_PAGE_SIZE;
        const paginatedUsers = allUsers.slice(startIndex, endIndex);
        const hasMore = endIndex < allUsers.length;
        
        
        set({ 
          users: paginatedUsers,
          loading: false,
          hasMore,
        });
      }
    } catch (error) {
      set({ 
        error: error instanceof Error ? error.message : 'Unknown error occurred',
        loading: false 
      });
    }
  },

  loadMoreUsers: async () => {
    const { currentPage, hasMore, loadingMore, allUsers, users } = get();
    
    if (!hasMore || loadingMore) return;
    
    set({ loadingMore: true });
    try {
      const nextPage = currentPage + 1;
      const startIndex = (nextPage - 1) * PAGINATION_CONFIG.DEFAULT_PAGE_SIZE;
      const endIndex = startIndex + PAGINATION_CONFIG.DEFAULT_PAGE_SIZE;
      
      const newUsers = allUsers.slice(startIndex, endIndex);
      const hasMoreAfterLoad = endIndex < allUsers.length;
      
      set({ 
        users: [...users, ...newUsers],
        currentPage: nextPage,
        hasMore: hasMoreAfterLoad,
        loadingMore: false,
      });
    } catch (error) {
      set({ 
        error: error instanceof Error ? error.message : 'Unknown error occurred',
        loadingMore: false 
      });
    }
  },

  resetPagination: () => {
    set({ 
      currentPage: PAGINATION_CONFIG.INITIAL_PAGE,
      hasMore: true,
      users: [],
      allUsers: [], // Limpiar también el cache
    });
  },

  selectUser: (user: User) => {
    set({ selectedUser: user });
  },

  clearSelectedUser: () => {
    set({ selectedUser: null });
  },

  setLoading: (loading: boolean) => {
    set({ loading });
  },

  setError: (error: string | null) => {
    set({ error });
  },

  setSearchTerm: (searchTerm: string) => {
    set({ searchTerm });
  },

  // Function to get filtered users
  getFilteredUsers: () => {
    const { users, allUsers, searchTerm } = get();
    // Si hay búsqueda, buscar en todos los usuarios, sino usar los usuarios paginados
    const usersToSearch = searchTerm ? allUsers : users;
    return searchUsersUseCase.execute(usersToSearch, searchTerm);
  },
}));
