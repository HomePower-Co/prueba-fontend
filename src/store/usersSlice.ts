import {
  createSlice,
  createAsyncThunk,
  type PayloadAction,
} from "@reduxjs/toolkit";
import type { User } from "../types/User";
import type { RootState } from "./index";

interface UsersState {
  users: User[];
  status: "idle" | "loading" | "succeeded" | "failed";
  error: string | null;
  lastFetched: number | null;
  currentUser: User | null;
}

const initialState: UsersState = {
  users: [],
  status: "idle",
  error: null,
  lastFetched: null,
  currentUser: null,
};

// Fetch all users
export const fetchUsers = createAsyncThunk(
  "users/fetchUsers",
  async (_, { rejectWithValue }) => {
    try {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/users"
      );

      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }

      const data = await response.json();

      return data as User[];
    } catch (error) {
      // console.error("Error fetching users:", error);
      if (error instanceof Error) {
        return rejectWithValue(error.message);
      }
      return rejectWithValue("An unknown error occurred");
    }
  }
);

// Fetch a single user by ID
export const fetchUserById = createAsyncThunk(
  "users/fetchUserById",
  async (userId: number, { rejectWithValue }) => {
    try {
      const response = await fetch(
        `https://jsonplaceholder.typicode.com/users/${userId}`
      );

      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }

      const data = await response.json();

      return data as User;
    } catch (error) {
      // console.error(`Error fetching user ${userId}:`, error);
      if (error instanceof Error) {
        return rejectWithValue(error.message);
      }
      return rejectWithValue("An unknown error occurred");
    }
  }
);

const usersSlice = createSlice({
  name: "users",
  initialState,
  reducers: {
    clearCurrentUser: (state) => {
      state.currentUser = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Handle fetchUsers
      .addCase(fetchUsers.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchUsers.fulfilled, (state, action: PayloadAction<User[]>) => {
        state.status = "succeeded";
        state.users = action.payload;
        state.lastFetched = Date.now();
        state.error = null;
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload as string;
      })

      // Handle fetchUserById
      .addCase(fetchUserById.pending, (state) => {
        state.status = "loading";
        state.currentUser = null;
      })
      .addCase(
        fetchUserById.fulfilled,
        (state, action: PayloadAction<User>) => {
          state.status = "succeeded";
          state.currentUser = action.payload;

          // Also update the user in the users array if it exists
          const index = state.users.findIndex(
            (user) => user.id === action.payload.id
          );
          if (index !== -1) {
            state.users[index] = action.payload;
          } else {
            state.users.push(action.payload);
          }

          state.error = null;
        }
      )
      .addCase(fetchUserById.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload as string;
        state.currentUser = null;
      });
  },
});

export const { clearCurrentUser } = usersSlice.actions;

// Selectors
export const selectUsers = (state: RootState) => state.usersState.users;
export const selectStatus = (state: RootState) => state.usersState.status;
export const selectError = (state: RootState) => state.usersState.error;
export const selectCurrentUser = (state: RootState) =>
  state.usersState.currentUser;
export const selectUserById = (state: RootState, userId: number) =>
  state.usersState.users.find((user) => user.id === userId);

export default usersSlice.reducer;
