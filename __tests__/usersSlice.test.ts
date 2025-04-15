import { configureStore } from "@reduxjs/toolkit";
import usersReducer, {
  fetchUsers,
  fetchUserById,
  clearCurrentUser,
  selectUsers,
  selectStatus,
  selectError,
  selectCurrentUser,
  selectUserById,
} from "../src/store/usersSlice";

// Mock fetch
global.fetch = jest.fn();

describe("users slice", () => {
  let store;

  beforeEach(() => {
    // Reset fetch mock
    (fetch as jest.Mock).mockReset();

    // Create a new store for each test
    store = configureStore({
      reducer: {
        usersState: usersReducer,
      },
    });
  });

  describe("reducers", () => {
    test("clearCurrentUser should set currentUser to null", () => {
      // Set initial state with a currentUser
      store.dispatch({
        type: "users/fetchUserById/fulfilled",
        payload: { id: 1, name: "Test User" },
      });

      // Ensure we have a currentUser
      expect(selectCurrentUser(store.getState())).not.toBeNull();

      // Clear the current user
      store.dispatch(clearCurrentUser());

      // Verify state
      expect(selectCurrentUser(store.getState())).toBeNull();
    });
  });

  describe("fetchUsers thunk", () => {
    test("should handle pending state", () => {
      store.dispatch({ type: "users/fetchUsers/pending" });

      const state = store.getState().usersState;
      expect(state.status).toBe("loading");
    });

    test("should handle fulfilled state", () => {
      const mockUsers = [{ id: 1, name: "Test User" }];

      store.dispatch({
        type: "users/fetchUsers/fulfilled",
        payload: mockUsers,
      });

      const state = store.getState().usersState;
      expect(state.status).toBe("succeeded");
      expect(state.users).toEqual(mockUsers);
      expect(state.error).toBeNull();
      expect(state.lastFetched).not.toBeNull();
    });

    test("should handle rejected state", () => {
      store.dispatch({
        type: "users/fetchUsers/rejected",
        payload: "Error message",
      });

      const state = store.getState().usersState;
      expect(state.status).toBe("failed");
      expect(state.error).toBe("Error message");
    });

    test("should fetch users successfully", async () => {
      const mockUsers = [{ id: 1, name: "Test User" }];

      (fetch as jest.Mock).mockResolvedValueOnce({
        ok: true,
        json: async () => mockUsers,
      });

      await store.dispatch(fetchUsers());

      const state = store.getState().usersState;
      expect(state.status).toBe("succeeded");
      expect(state.users).toEqual(mockUsers);
      expect(fetch).toHaveBeenCalledWith(
        "https://jsonplaceholder.typicode.com/users"
      );
    });

    test("should handle fetch error", async () => {
      (fetch as jest.Mock).mockResolvedValueOnce({
        ok: false,
        status: 404,
      });

      await store.dispatch(fetchUsers());

      const state = store.getState().usersState;
      expect(state.status).toBe("failed");
      expect(state.error).toBe("HTTP error! Status: 404");
    });

    test("should handle network error", async () => {
      (fetch as jest.Mock).mockRejectedValueOnce(new Error("Network error"));

      await store.dispatch(fetchUsers());

      const state = store.getState().usersState;
      expect(state.status).toBe("failed");
      expect(state.error).toBe("Network error");
    });
  });

  describe("fetchUserById thunk", () => {
    test("should handle pending state", () => {
      store.dispatch({ type: "users/fetchUserById/pending" });

      const state = store.getState().usersState;
      expect(state.status).toBe("loading");
      expect(state.currentUser).toBeNull();
    });

    test("should handle fulfilled state with new user", () => {
      const mockUser = { id: 1, name: "Test User" };

      store.dispatch({
        type: "users/fetchUserById/fulfilled",
        payload: mockUser,
      });

      const state = store.getState().usersState;
      expect(state.status).toBe("succeeded");
      expect(state.currentUser).toEqual(mockUser);
      expect(state.users).toContainEqual(mockUser);
      expect(state.error).toBeNull();
    });

    test("should handle fulfilled state with existing user", () => {
      // Add a user to the state
      const existingUser = { id: 1, name: "Existing User" };
      store.dispatch({
        type: "users/fetchUsers/fulfilled",
        payload: [existingUser],
      });

      // Update the same user
      const updatedUser = { id: 1, name: "Updated User" };
      store.dispatch({
        type: "users/fetchUserById/fulfilled",
        payload: updatedUser,
      });

      const state = store.getState().usersState;
      expect(state.status).toBe("succeeded");
      expect(state.currentUser).toEqual(updatedUser);
      expect(state.users).toContainEqual(updatedUser);
      expect(state.users).not.toContainEqual(existingUser);
      expect(state.users.length).toBe(1); // Ensure we didn't duplicate the user
    });

    test("should handle rejected state", () => {
      store.dispatch({
        type: "users/fetchUserById/rejected",
        payload: "Error message",
      });

      const state = store.getState().usersState;
      expect(state.status).toBe("failed");
      expect(state.error).toBe("Error message");
      expect(state.currentUser).toBeNull();
    });

    test("should fetch user by id successfully", async () => {
      const mockUser = { id: 1, name: "Test User" };

      (fetch as jest.Mock).mockResolvedValueOnce({
        ok: true,
        json: async () => mockUser,
      });

      await store.dispatch(fetchUserById(1));

      const state = store.getState().usersState;
      expect(state.status).toBe("succeeded");
      expect(state.currentUser).toEqual(mockUser);
      expect(fetch).toHaveBeenCalledWith(
        "https://jsonplaceholder.typicode.com/users/1"
      );
    });

    test("should handle fetch error", async () => {
      (fetch as jest.Mock).mockResolvedValueOnce({
        ok: false,
        status: 404,
      });

      await store.dispatch(fetchUserById(999));

      const state = store.getState().usersState;
      expect(state.status).toBe("failed");
      expect(state.error).toBe("HTTP error! Status: 404");
      expect(state.currentUser).toBeNull();
    });
  });

  describe("selectors", () => {
    beforeEach(() => {
      // Set up some state to test the selectors
      const mockUsers = [
        { id: 1, name: "User 1" },
        { id: 2, name: "User 2" },
      ];

      store.dispatch({
        type: "users/fetchUsers/fulfilled",
        payload: mockUsers,
      });

      store.dispatch({
        type: "users/fetchUserById/fulfilled",
        payload: mockUsers[0],
      });

      store.dispatch({
        type: "users/fetchUserById/rejected",
        payload: "Some error",
      });
    });

    test("selectUsers returns all users", () => {
      const users = selectUsers(store.getState());
      expect(users.length).toBe(2);
      expect(users[0].name).toBe("User 1");
      expect(users[1].name).toBe("User 2");
    });

    test("selectStatus returns current status", () => {
      const status = selectStatus(store.getState());
      expect(status).toBe("failed");
    });

    test("selectError returns current error", () => {
      const error = selectError(store.getState());
      expect(error).toBe("Some error");
    });

    test("selectCurrentUser returns current user", () => {
      const currentUser = selectCurrentUser(store.getState());
      expect(currentUser).toBeNull(); // Should be null after the rejected action
    });

    test("selectUserById returns user with matching id", () => {
      const user = selectUserById(store.getState(), 2);
      expect(user.name).toBe("User 2");
    });

    test("selectUserById returns undefined for non-existent id", () => {
      const user = selectUserById(store.getState(), 999);
      expect(user).toBeUndefined();
    });
  });
});
