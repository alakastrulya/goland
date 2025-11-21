"use client"

import { useEffect, useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { fetchLogs } from "../../redux/features/logSlice"
import "./AdminLogs.css"

const AdminLogs = () => {
  const dispatch = useDispatch()
  const { logs, loading } = useSelector((state) => state.logs)
  const [query, setQuery] = useState("")

  useEffect(() => {
    dispatch(fetchLogs())
  }, [dispatch])

  const filtered = logs.filter((l) =>
    l.username?.toLowerCase().includes(query.toLowerCase()) ||
    l.action?.toLowerCase().includes(query.toLowerCase())
  )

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
            {loading ? (
              <tr>
                <td colSpan="4" className="loading-cell">Loading...</td>
              </tr>
            ) : filtered.length === 0 ? (
              <tr>
                <td colSpan="4" className="empty-cell">No logs found</td>
              </tr>
            ) : (
              filtered.map((l) => (
                <tr key={l.id}>
                  <td>{l.username}</td>
                  <td>{l.action}</td>
                  <td>{l.meta || "—"}</td>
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