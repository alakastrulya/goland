"use client"

import { useEffect } from "react"
import { useDispatch, useSelector } from "react-redux"
import { fetchUsers, deleteUser } from "../../redux/features/usersSlice"
import "./AdminUsers.css"
import { promoteUser } from "../../redux/features/usersSlice"

const AdminUsers = () => {
  const dispatch = useDispatch()
  const { users, loading, error } = useSelector((state) => state.users)
  const currentUser = useSelector((state) => state.auth.user)

  useEffect(() => {
    dispatch(fetchUsers())
  }, [dispatch])

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      dispatch(deleteUser(id))
    }
  }

  const handlePromote = (id) => {
    if (window.confirm("Promote this user to admin?")) {
      dispatch(promoteUser(id))
    }
  }


  const filteredUsers = users.filter((u) => u.id !== currentUser?.id)

  if (loading) return <div className="loading">Loading users...</div>
  if (error) return <div className="error">Error: {error}</div>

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
            {filteredUsers.length === 0 ? (
              <tr>
                <td colSpan="5" className="empty-cell">No other users found</td>
              </tr>
            ) : (
              filteredUsers.map((u) => (
                <tr key={u.id}>
                  <td>{u.username}</td>
                  <td>{u.email || "—"}</td>
                  <td>
                    <span className={`role-badge ${u.role}`}>
                      {u.role}
                    </span>
                  </td>
                  <td>{new Date(u.created_at).toLocaleString()}</td>
                  <td>
                    {u.role !== "admin" && (
                      <button
                        onClick={() => handlePromote(u.id)}
                        className="promote-button"
                      >
                        Promote to Admin
                      </button>
                    )}
                    <button
                      onClick={() => handleDelete(u.id)}
                      className="delete-button"
                    >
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