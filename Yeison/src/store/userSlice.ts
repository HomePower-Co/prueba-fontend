import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import { User } from "../../Yeison/types/user";
import * as api from "../api/usersApi";

export interface UsersState {
  list: User[];
  loading: boolean;
  error: string | null;
}

const initialState: UsersState = { list: [], loading: false, error: null };

export const loadUsers = createAsyncThunk("users/load", async () => {
  const data = await api.fetchUsers();
  return data;
});

const userSlice = createSlice({
  name: "users",
  initialState,
  reducers: {
    setUsers(state, action: PayloadAction<User[]>) {
      state.list = action.payload;
    },
  },
  extraReducers(builder) {
    builder
      .addCase(loadUsers.pending, (state) => { state.loading = true; state.error = null; })
      .addCase(loadUsers.fulfilled, (state, action) => { state.list = action.payload; state.loading = false; })
      .addCase(loadUsers.rejected, (state, action) => { state.loading = false; state.error = action.error.message ?? "Error"; });
  },
});

export const { setUsers } = userSlice.actions;
export default userSlice.reducer;