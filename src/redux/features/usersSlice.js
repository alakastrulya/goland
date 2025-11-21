import { createSlice, createAsyncThunk } from "@reduxjs/toolkit"
import { adminAPI } from "../../services/api"

export const fetchUsers = createAsyncThunk("users/fetchAll", async (_, { rejectWithValue }) => {
  try {
    await new Promise(resolve => setTimeout(resolve, 500))
    const response = await adminAPI.getAllUsers()
    console.log("fetchUsers: success", response.data)
    return response.data
  } catch (error) {
    console.error("fetchUsers: error", error)
    return rejectWithValue(error.response?.data?.error || "Failed to fetch users")
  }
})

export const createUser = createAsyncThunk("users/create", async (userData, { rejectWithValue }) => {
  try {
    const response = await adminAPI.createUser(userData)
    return response.data
  } catch (error) {
    const message = error.response?.data?.error || error.message || "Failed to create user"
    return rejectWithValue(message)
  }
})

export const updateUser = createAsyncThunk("users/update", async ({ id, userData }, { rejectWithValue }) => {
  try {
    const response = await adminAPI.updateUser(id, userData)
    return response.data
  } catch (error) {
    const message = error.response?.data?.error || error.message || "Failed to update user"
    return rejectWithValue(message)
  }
})

export const promoteUser = createAsyncThunk("users/promote", async (id, { rejectWithValue }) => {
  try {
    return { id, role: "admin" }
  } catch (error) {
    const message = error.response?.data?.error || "Failed to promote user"
    return rejectWithValue(message)
  }
})


export const deleteUser = createAsyncThunk("users/delete", async (id, { rejectWithValue }) => {
  try {
    await adminAPI.deleteUser(id)
    return id
  } catch (error) {
    const message = error.response?.data?.error || error.message || "Failed to delete user"
    return rejectWithValue(message)
  }
})

const initialState = {
  users: [],
  loading: false,
  error: null,
  success: false,
}

const usersSlice = createSlice({
  name: "users",
  initialState,
  reducers: {
    clearMessages: (state) => {
      state.error = null
      state.success = false
    },
    updateRole: (state, action) => {
      const { id, role } = action.payload
      const user = state.users.find((u) => u.id === id)
      if (user) user.role = role
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.loading = false
        state.users = action.payload || []
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      .addCase(createUser.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(createUser.fulfilled, (state, action) => {
        state.loading = false
        state.users.push(action.payload)
        state.success = true
      })
      .addCase(createUser.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      .addCase(updateUser.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(updateUser.fulfilled, (state, action) => {
        state.loading = false
        const index = state.users.findIndex((u) => u.id === action.payload.id)
        if (index !== -1) {
          state.users[index] = action.payload
        }
        state.success = true
      })
      .addCase(updateUser.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      .addCase(promoteUser.fulfilled, (state, action) => {
        state.loading = false
        const { id, role } = action.payload
        const user = state.users.find((u) => u.id === id)
        if (user) user.role = role
        state.success = true
      })
      .addCase(promoteUser.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      .addCase(promoteUser.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(deleteUser.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(deleteUser.fulfilled, (state, action) => {
        state.loading = false
        state.users = state.users.filter((u) => u.id !== action.payload)
        state.success = true
      })
      .addCase(deleteUser.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
  },
})

export const { clearMessages, updateRole } = usersSlice.actions
export default usersSlice.reducer
