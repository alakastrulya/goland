"use client"
import { NavLink, useNavigate } from "react-router-dom"
import { useSelector, useDispatch } from "react-redux"
import { logout } from "../../redux/features/authSlice"
import "./Sidebar.css"

const Sidebar = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { user } = useSelector((state) => state.auth)

  const userMenuItems = [
    { path: "/app/dashboard", icon: "📅", label: "Dashboard" },
    { path: "/app/habits", icon: "💡", label: "Habits" },
  ]

  const adminMenuItems = [
    { path: "/app/admin/users", icon: "👥", label: "Users" },
    { path: "/app/admin/logs", icon: "📋", label: "Logs" },
  ]

  const handleLogout = () => {
    dispatch(logout())
    navigate("/")
  }

  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <h2>🍃 Habit Tracker</h2>
      </div>

      <nav className="sidebar-nav">
        {userMenuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}
            end
          >
            <span className="nav-icon">{item.icon}</span>
            <span className="nav-label">{item.label}</span>
          </NavLink>
        ))}

        {user?.role === "admin" &&
          adminMenuItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}
              end
            >
              <span className="nav-icon">{item.icon}</span>
              <span className="nav-label">{item.label}</span>
            </NavLink>
          ))}
      </nav>

      <div className="sidebar-footer">
        <button onClick={handleLogout} className="logout-button">
          <span className="nav-icon">🚪</span>
          <span className="nav-label">Logout</span>
        </button>
      </div>
    </div>
  )
}

export default Sidebar
