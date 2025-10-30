import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  logs: [
    { id: 1, username: "admin", action: "Deleted user1", meta: "IP: 127.0.0.1", timestamp: new Date().toISOString() },
    { id: 2, username: "user1", action: "Created habit", meta: "-", timestamp: new Date().toISOString() },
  ],
  loading: false,
};

const logSlice = createSlice({
  name: "logs",
  initialState,
  reducers: {
    fetchLogs: (state) => state,
  },
});

export const { fetchLogs } = logSlice.actions;
export default logSlice.reducer;
