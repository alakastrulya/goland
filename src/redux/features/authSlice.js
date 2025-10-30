import { createSlice, createAsyncThunk } from "@reduxjs/toolkit"
import { authAPI } from "../../services/api"

export const loginUser = createAsyncThunk("auth/login", async ({ username, password }, { rejectWithValue }) => {
  try {
    const response = await authAPI.login(username, password)
    const { token, user } = response.data

    localStorage.setItem("token", token)
    localStorage.setItem("user", JSON.stringify(user))

    return { token, user }
  } catch (error) {
    const message = error.response?.data || error.message || "Login failed"
    return rejectWithValue(message)
  }
})

export const registerUser = createAsyncThunk(
  "auth/register",
  async ({ username, email, password, birth_date }, { rejectWithValue }) => {
    try {
      const response = await authAPI.register({
        username,
        email,
        password,
        birth_date,
      })
      return response.data
    } catch (error) {
      const message = error.response?.data || error.message || "Registration failed"
      return rejectWithValue(message)
    }
  },
)

export const logoutUser = createAsyncThunk("auth/logout", async (_, { rejectWithValue }) => {
  try {
    localStorage.removeItem("token")
    localStorage.removeItem("user")
    return null
  } catch (error) {
    return rejectWithValue("Logout failed")
  }
})

const getInitialAuth = () => {
  const token = localStorage.getItem("token")
  const user = localStorage.getItem("user")
  return {
    user: user ? JSON.parse(user) : null,
    token: token || null,
    isAuthenticated: !!token,
  }
}

const initialAuth = getInitialAuth()

const initialState = {
  user: initialAuth.user,
  token: initialAuth.token,
  loading: false,
  error: null,
  success: false,
  isAuthenticated: initialAuth.isAuthenticated,
}

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    clearMessages: (state) => {
      state.error = null
      state.success = false
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => {
        state.loading = true
        state.error = null
        state.success = false
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false
        state.user = action.payload.user
        state.token = action.payload.token
        state.isAuthenticated = true
        state.success = true
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
        state.isAuthenticated = false
      })
      .addCase(registerUser.pending, (state) => {
        state.loading = true
        state.error = null
        state.success = false
      })
      .addCase(registerUser.fulfilled, (state) => {
        state.loading = false
        state.success = true
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      .addCase(logoutUser.fulfilled, (state) => {
        state.user = null
        state.token = null
        state.isAuthenticated = false
        state.loading = false
        state.error = null
      })
  },
})

export const { clearMessages } = authSlice.actions
export default authSlice.reducer
