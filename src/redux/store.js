import { configureStore } from "@reduxjs/toolkit"
import authReducer from "./features/authSlice"
import usersReducer from "./features/usersSlice"
import habitsReducer from "./features/habitsSlice"
import logsReducer from "./features/logSlice"

export const store = configureStore({
  reducer: {
    auth: authReducer,
    users: usersReducer,
    habits: habitsReducer,
    logs: logsReducer,
  },
})
