import { createSlice, createAsyncThunk } from "@reduxjs/toolkit"
import { habitAPI } from "../../services/api"
import { logUserAction } from "../../utils/logUserAction"
export const fetchHabits = createAsyncThunk("habits/fetchAll", async (_, { rejectWithValue }) => {
  try {
    await new Promise(resolve => setTimeout(resolve, 500))
    const response = await habitAPI.getAll()
    logUserAction("fetch_habits", `Loaded ${response.data.length} habits`) 
    return response.data
  } catch (error) {
    const message = error.response?.data?.error || error.message || "Failed to fetch habits"
    logUserAction("fetch_habits_failed", message) 
    return rejectWithValue(message)
  }
})

export const createHabit = createAsyncThunk("habits/create", async (habitData, { rejectWithValue }) => {
  try {
    const response = await habitAPI.create(habitData)
    logUserAction("create_habit", `Title: ${habitData.title || habitData.name}`) 
    return response.data
  } catch (error) {
    const message = error.response?.data?.error || error.message || "Failed to create habit"
    logUserAction("create_habit_failed", message) 
    return rejectWithValue(message)
  }
})

export const updateHabit = createAsyncThunk("habits/update", async ({ id, habitData }, { rejectWithValue }) => {
  try {
    const response = await habitAPI.update(id, habitData)
    logUserAction("update_habit", `ID: ${id}, Title: ${habitData.title || habitData.name}`) 
    return response.data
  } catch (error) {
    const message = error.response?.data?.error || error.message || "Failed to update habit"
    logUserAction("update_habit_failed", `ID: ${id}, Error: ${message}`) 
    return rejectWithValue(message)
  }
})

export const deleteHabit = createAsyncThunk("habits/delete", async (id, { rejectWithValue }) => {
  try {
    await habitAPI.delete(id)
    logUserAction("delete_habit", `ID: ${id}`) 
    return id
  } catch (error) {
    const message = error.response?.data?.error || error.message || "Failed to delete habit"
    logUserAction("delete_habit_failed", `ID: ${id}, Error: ${message}`) 
    return rejectWithValue(message)
  }
})

export const markHabitComplete = createAsyncThunk("habits/markComplete", async ({ id, date }, { rejectWithValue }) => {
  try {
    const response = await habitAPI.markCompleted(id, date)
    logUserAction("mark_habit_complete", `Habit ID: ${id}, Date: ${date}`) 
    return { habitId: id, log: response.data }
  } catch (error) {
    const message = error.response?.data?.error || error.message || "Failed to mark habit complete"
    logUserAction("mark_habit_complete_failed", `ID: ${id}, Error: ${message}`) 
    return rejectWithValue(message)
  }
})

const initialState = {
  habits: [],
  loading: false,
  error: null,
  success: false,
}

const habitsSlice = createSlice({
  name: "habits",
  initialState,
  reducers: {
    clearMessages: (state) => {
      state.error = null
      state.success = false
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchHabits.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchHabits.fulfilled, (state, action) => {
        state.loading = false
        state.habits = action.payload || []
      })
      .addCase(fetchHabits.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      .addCase(createHabit.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(createHabit.fulfilled, (state, action) => {
        state.loading = false
        state.habits.push(action.payload)
        state.success = true
      })
      .addCase(createHabit.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      .addCase(updateHabit.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(updateHabit.fulfilled, (state, action) => {
        state.loading = false
        const index = state.habits.findIndex((h) => h.id === action.payload.id)
        if (index !== -1) {
          state.habits[index] = action.payload
        }
        state.success = true
      })
      .addCase(updateHabit.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      .addCase(deleteHabit.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(deleteHabit.fulfilled, (state, action) => {
        state.loading = false
        state.habits = state.habits.filter((h) => h.id !== action.payload)
        state.success = true
      })
      .addCase(deleteHabit.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
      .addCase(markHabitComplete.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(markHabitComplete.fulfilled, (state, action) => {
        state.loading = false
        const { habitId, log } = action.payload
        const habit = state.habits.find(h => h.id === habitId)
        if (habit) {
          if (!habit.logs) habit.logs = []
          habit.logs = [...habit.logs, log] 
        }
      })
      .addCase(markHabitComplete.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload
      })
  },
})

export default habitsSlice.reducer
export const { clearMessages } = habitsSlice.actions