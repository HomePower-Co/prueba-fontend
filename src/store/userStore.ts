
import { create } from 'zustand'
import type { User } from '../api/users'

//define el tipo del estado
interface UserStore {
  users: User[]
  setUsers: (users: User[]) => void
}



export const useUserStore = create<UserStore>((set) => ({
  users: [],
  setUsers: (users) => set({ users }),
}))
