import { User } from "@/types";
import { create } from "zustand";

interface UsersStore {
  users: User[];
  addUser: (user: User) => void;
  addAllUsers: (users: User[]) => void;
  removeUser: (userId: number) => void;
  updateUser: (updatedUser: User) => void;
  clearUsers: () => void;
  getUserById: (userId: number) => User | undefined;
  getAllUsers: () => User[];
}

const useUsersStore = create<UsersStore>((set) => ({
  users: [],
  addUser: (user: User) =>
    set((state: any) => ({
      users: [...state.users, user],
    })),
  addAllUsers: (users: User[]) =>
    set(() => ({
      users: users,
    })),
  removeUser: (userId: number) =>
    set((state: any) => ({
      users: state.users.filter((user: User) => user.id !== userId),
    })),
  updateUser: (updatedUser: User) =>
    set((state: any) => ({
      users: state.users.map((user: User) =>
        user.id === updatedUser.id ? updatedUser : user
      ),
    })),
  clearUsers: () =>
    set(() => ({
      users: [],
    })),
  getUserById: (userId: number): User | undefined =>
    useUsersStore.getState().users.find((user: User) => user.id === userId),
  getAllUsers: (): User[] =>
    useUsersStore.getState().users,
}));
export { useUsersStore };
export type { UsersStore };

