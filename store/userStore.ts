import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface User {
  id: number;
  name: string;
  email: string;
  phone: string;
  address: {
    street: string;
    city: string;
  };
  company: {
    name: string;
  };
}

interface UserStore {
  data: User[];
  loadingUsers: boolean;
  loadingDetails: boolean;
  selectedUser: User | null;
  searchInput: string;
  modalVisible: boolean;

  setData: (users: User[]) => void;
  setLoadingUsers: (loading: boolean) => void;
  setLoadingDetails: (loading: boolean) => void;
  setSelectedUser: (user: User | null) => void;
  setSearchInput: (text: string) => void;
  setModalVisible: (visible: boolean) => void;
  handleSearchChange: (text: string) => Promise<void>;
}

export const useUserStore = create<UserStore>((set) => ({
  data: [],
  loadingUsers: true,
  loadingDetails: true,
  selectedUser: null,
  searchInput: '',
  modalVisible: false,

  setData: (users) => set({ data: users }),
  setLoadingUsers: (loading) => set({ loadingUsers: loading }),
  setLoadingDetails: (loading) => set({ loadingDetails: loading }),
  setSelectedUser: (user) => set({ selectedUser: user }),
  setSearchInput: (text) => set({ searchInput: text }),
  setModalVisible: (visible) => set({ modalVisible: visible }),

  handleSearchChange: async (text: string) => {
    set({ searchInput: text });
    try {
      await AsyncStorage.setItem('@search_input', text);
    } catch (e) {
      console.error('Error al guardar búsqueda:', e);
    }
  },
}));
