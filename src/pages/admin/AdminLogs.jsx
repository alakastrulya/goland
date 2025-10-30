// src/pages/admin/AdminLogs.jsx
"use client"

import { useEffect, useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { fetchLogs } from "../../redux/features/logSlice"
import "./AdminLogs.css"

const AdminLogs = () => {
  const dispatch = useDispatch()
  // const { logs, loading } = useSelector((state) => state.logs)
const [logs, setLogs] = useState([])

  const [query, setQuery] = useState("")

  
  useEffect(() => {
    const storedLogs = JSON.parse(localStorage.getItem("logs") || "[]")
    setLogs(storedLogs)
  }, [])


  useEffect(() => {
    dispatch(fetchLogs())
  }, [dispatch])

  const filtered = logs.filter((l) =>
    l.username?.toLowerCase().includes(query.toLowerCase()) ||
    l.action?.toLowerCase().includes(query.toLowerCase())
  )

  useEffect(() => {
  const mockLogs = [
    {
      id: 1,
      username: "Admin",
      action: "Created new category",
      meta: "127.0.0.1",
      timestamp: Date.now(),
    },
    {
      id: 2,
      username: "User123",
      action: "Updated habit",
      meta: "192.168.0.5",
      timestamp: Date.now() - 100000,
    },
  ]
  localStorage.setItem("logs", JSON.stringify(mockLogs))
}, [])


  return (
    <div className="admin-logs-page">
      <h1>Activity Logs</h1>

      <div className="filter-bar">
        <input
          type="text"
          placeholder="Search by user or action..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="filter-input"
        />
      </div>

      <div className="admin-section">
        <table className="logs-table">
          <thead>
            <tr>
              <th>User</th>
              <th>Action</th>
              <th>IP / Meta</th>
              <th>Timestamp</th>
            </tr>
          </thead>
        <tbody>
          {logs.length === 0 ? (
            <tr><td colSpan="4">Loading...</td></tr>
          ) : filtered.length === 0 ? (
            <tr><td colSpan="4">No logs found</td></tr>
          ) : (
            filtered.map((l) => (
              <tr key={l.id}>
                <td>{l.username}</td>
                <td>{l.action}</td>
                <td>{l.meta || "-"}</td>
                <td>{new Date(l.timestamp).toLocaleString()}</td>
              </tr>
            ))
          )}
        </tbody>

        </table>
      </div>
    </div>
  )
}

export default AdminLogs
