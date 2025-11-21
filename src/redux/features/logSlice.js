import { createSlice, createAsyncThunk } from "@reduxjs/toolkit"
import { adminAPI } from "../../services/api"

export const fetchLogs = createAsyncThunk("logs/fetchLogs", async (_, { rejectWithValue }) => {
  try {
    await new Promise(resolve => setTimeout(resolve, 500))
    const response = await adminAPI.getLogs()
    return response.data
  } catch (error) {
    return rejectWithValue(error.response?.data?.error || "Failed to fetch logs")
  }
})

const initialState = {
  logs: [],
  loading: false,
  error: null,
}

const logSlice = createSlice({
  name: "logs",
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchLogs.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchLogs.fulfilled, (state, action) => {
        state.loading = false
        state.logs = action.payload
      })
      .addCase(fetchLogs.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
  },
})

export const { clearError } = logSlice.actions
export default logSlice.reducer
