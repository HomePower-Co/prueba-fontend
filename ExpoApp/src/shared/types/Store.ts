import { User } from '../../entities/User';

export interface UsersState {
  users: User[];
  allUsers: User[]; // Cache de todos los usuarios para paginación
  selectedUser: User | null;
  loading: boolean;
  loadingMore: boolean;
  error: string | null;
  searchTerm: string;
  currentPage: number;
  hasMore: boolean;
  totalCount: number;
}

export interface UsersActions {
  fetchUsers: () => Promise<void>;
  loadMoreUsers: () => Promise<void>;
  selectUser: (user: User) => void;
  clearSelectedUser: () => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  setSearchTerm: (searchTerm: string) => void;
  getFilteredUsers: () => User[];
  resetPagination: () => void;
}

export type UsersStore = UsersState & UsersActions;
