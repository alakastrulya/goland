// src/pages/admin/AdminUsers.jsx
"use client"

import { useEffect } from "react"
import { useDispatch, useSelector } from "react-redux"
import { fetchUsers, deleteUser, updateRole } from "../../redux/features/usersSlice"
import "./AdminUsers.css"

const AdminUsers = () => {
  const dispatch = useDispatch()
  const { users, loading } = useSelector((state) => state.users)

  useEffect(() => {
    dispatch(fetchUsers())
  }, [dispatch])

  const toggleRole = (u) => {
    const newRole = u.role === "admin" ? "user" : "admin"
    dispatch(updateRole({ id: u.id, role: newRole }))
  }

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      dispatch(deleteUser(id))
    }
  }

  return (
    <div className="admin-users-page">
      <h1>User Management</h1>
      <div className="admin-section">
        <table className="user-table">
          <thead>
            <tr>
              <th>Username</th>
              <th>Email</th>
              <th>Role</th>
              <th>Created</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan="5">Loading...</td></tr>
            ) : users.length === 0 ? (
              <tr><td colSpan="5">No users found</td></tr>
            ) : (
              users.map((u) => (
                <tr key={u.id}>
                  <td>{u.username}</td>
                  <td>{u.email}</td>
                  <td>{u.role}</td>
                  <td>{new Date(u.createdAt).toLocaleString()}</td>
                  <td>
                    <button className="role-select" onClick={() => toggleRole(u)}>
                      {u.role === "admin" ? "Demote" : "Promote"}
                    </button>
                    <button className="delete-button" onClick={() => handleDelete(u.id)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default AdminUsers
