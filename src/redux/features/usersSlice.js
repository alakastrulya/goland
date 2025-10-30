import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  users: [
    { id: 1, username: "admin", email: "admin@example.com", role: "admin", createdAt: new Date().toISOString() },
    { id: 2, username: "user1", email: "user1@example.com", role: "user", createdAt: new Date().toISOString() },
  ],
  loading: false,
};

const usersSlice = createSlice({
  name: "users",
  initialState,
  reducers: {
    fetchUsers: (state) => state,
    deleteUser: (state, action) => {
      state.users = state.users.filter((u) => u.id !== action.payload);
    },
    updateRole: (state, action) => {
      const { id, role } = action.payload;
      const user = state.users.find((u) => u.id === id);
      if (user) user.role = role;
    },
  },
});

export const { fetchUsers, deleteUser, updateRole } = usersSlice.actions;
export default usersSlice.reducer;
