// src/redux/features/authSlice.js
"use client";

import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

// Simulated in-memory user store
let registeredUsers = [
  { username: "test", password: "test123", email: "test@example.com", id: 1 },
];

export const loginUser = createAsyncThunk(
  "auth/login",
  async ({ username, password }, { rejectWithValue }) => {
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000)); // Simulate network delay
      const user = registeredUsers.find(
        (u) => u.username === username && u.password === password
      );
      if (user) {
        const mockResponse = {
          token: `mock-token-${user.id}`,
          user: { username: user.username, id: user.id, email: user.email },
        };
        localStorage.setItem("token", mockResponse.token);
        localStorage.setItem("user", JSON.stringify(mockResponse.user));
        return mockResponse;
      } else {
        throw new Error("Invalid credentials");
      }
    } catch (error) {
      return rejectWithValue(error.message || "Login failed");
    }
  }
);

export const registerUser = createAsyncThunk(
  "auth/register",
  async ({ username, email, password, birth_date }, { rejectWithValue }) => {
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000)); // Simulate network delay
      if (registeredUsers.some((u) => u.username === username)) {
        throw new Error("Username already taken");
      }
      if (!username || !email || !password) {
        throw new Error("Invalid registration data");
      }
      const newUser = {
        username,
        password, // In a real app, hash this password
        email,
        id: registeredUsers.length + 1,
      };
      registeredUsers.push(newUser);
      const mockResponse = { message: "User registered successfully" };
      return mockResponse;
    } catch (error) {
      return rejectWithValue(error.message || "Registration failed");
    }
  }
);

export const logoutUser = createAsyncThunk("auth/logout", async (_, { rejectWithValue }) => {
  try {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    return null;
  } catch (error) {
    return rejectWithValue("Logout failed");
  }
});

const getInitialAuth = () => {
  const token = localStorage.getItem("token");
  const user = localStorage.getItem("user");
  return {
    user: user ? JSON.parse(user) : null,
    token: token || null,
    isAuthenticated: !!token,
  };
};

const initialAuth = getInitialAuth();

const initialState = {
  user: initialAuth.user,
  token: initialAuth.token,
  loading: false,
  error: null,
  success: false,
  isAuthenticated: initialAuth.isAuthenticated,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    clearMessages: (state) => {
      state.error = null;
      state.success = false;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.success = false;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload.user;
        state.token = action.payload.token;
        state.isAuthenticated = true;
        state.success = true;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.isAuthenticated = false;
      })
      .addCase(registerUser.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.success = false;
      })
      .addCase(registerUser.fulfilled, (state) => {
        state.loading = false;
        state.success = true;
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(logoutUser.fulfilled, (state) => {
        state.user = null;
        state.token = null;
        state.isAuthenticated = false;
        state.loading = false;
        state.error = null;
      });
  },
});

export const { clearMessages } = authSlice.actions;
export default authSlice.reducer;