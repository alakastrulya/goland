import { createSlice, createAsyncThunk } from "@reduxjs/toolkit"
import { authAPI, initializeCsrf } from "../../services/api" 


export const registerUser = createAsyncThunk(
  "auth/register",
  async (userData, { rejectWithValue }) => {
    try {
      await initializeCsrf()
      const response = await authAPI.register(userData)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.error || "Registration failed")
    }
  }
)

export const loginUser = createAsyncThunk(
  "auth/loginUser",
  async (credentials, { rejectWithValue }) => {
    try {
      const response = await authAPI.login(credentials)
      const token = response.data.token

      if (token) {
        localStorage.setItem("token", token)
      }

      if (response.data.user) {
        localStorage.setItem("user", JSON.stringify(response.data.user))
      }

      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data || "Login failed")
    }
  }
)

const initialState = {
  user: null,
  isAuthenticated: false,
  loading: false,
  error: null,
  success: false,
}

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    clearMessages: (state) => {
      state.error = null
      state.success = false
    },
    logout: (state) => {
      state.user = null
      state.isAuthenticated = false
      state.success = false
      localStorage.removeItem("token")
      localStorage.removeItem("user")
    },
  },
  
  extraReducers: (builder) => {
    builder
      // Register
      .addCase(registerUser.pending, (state) => {
        state.loading = true
        state.error = null
        state.success = false
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.loading = false
        state.success = true
        state.error = null
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
        state.success = false
      })
      // Login
      .addCase(loginUser.pending, (state) => {
        state.loading = true
        state.error = null
        state.success = false
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false
        state.user = action.payload.user
        state.isAuthenticated = true
        state.success = true
        state.error = null
        
        if (action.payload.token) {
          localStorage.setItem("token", action.payload.token)
        }
        if (action.payload.user) {
          localStorage.setItem("user", JSON.stringify(action.payload.user))
        }
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
        state.success = false
        state.isAuthenticated = false
      })
  },
})

export const { clearMessages, logout } = authSlice.actions
export default authSlice.reducer