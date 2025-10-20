/*import { create } from "zustand";
import { User } from "../types/user";

interface UserState {
  users: User[];
  loading: boolean;
  fetchUsers: () => Promise<void>;
}

export const useUserStore = create<UserState>((set) => ({
  users: [],
  loading: true,

  fetchUsers: async () => {
    try {
      const res = await fetch("https://jsonplaceholder.typicode.com/users");
      const data = await res.json();
      set({ users: data, loading: false });
    } catch (error) {
      console.error("Error al obtener usuarios:", error);
      set({ loading: false });
    }
  },
}));*/

import { create } from "zustand";
import { User } from "../../Yeison/types/user";

interface UserState {
  users: User[];
  loading: boolean;
  fetchUsers: () => Promise<void>;
}

export const useUserStore = create<UserState>((set) => ({
  users: [],
  loading: false, // inicia en false

  fetchUsers: async () => {
    set({ loading: true }); // activa loading al comenzar
    try {
      const res = await fetch("https://jsonplaceholder.typicode.com/users");
      const data: User[] = await res.json();

      // Agregamos avatar para cada usuario
      const usersWithAvatar = data.map((user) => ({
        ...user,
        avatar: `https://i.pravatar.cc/150?img=${user.id}`, // imagen aleatoria por id
      }));

      set({ users: usersWithAvatar, loading: false });
    } catch (error) {
      console.error("Error al obtener usuarios:", error);
      set({ loading: false });
    }
  },
}));