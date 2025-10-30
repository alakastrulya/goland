// src/components/Sidebar.jsx
"use client"

import { NavLink, useNavigate } from "react-router-dom"
import { useDispatch, useSelector } from "react-redux"
import { logoutUser } from "../../redux/features/authSlice"
import { FaSeedling } from "react-icons/fa"
import "./Sidebar.css"

const Sidebar = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  // const { user } = useSelector((state) => state.auth) 
  const user = { role: "admin", name: "Test Admin" } // 👈 временно подделанный админ


  const handleLogout = () => {
    // dispatch(logoutUser())
    navigate("/")
  }

  const menuItemsUser = [
    { path: "/users/dashboard", icon: "📅", label: "Dashboard" },
    { path: "/users/habits", icon: "💡", label: "Habits" },
  ]

  const menuItemsAdmin = [
    { path: "/admin/users", icon: "👥", label: "Users" },
    { path: "/admin/logs", icon: "📜", label: "Logs" },
  ]

  const menu = user?.role === "admin" ? menuItemsAdmin :  menuItemsUser

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <FaSeedling className="logo-icon-sidebar" />
        <h2>Habit Tracker</h2>
      </div>

      <nav className="sidebar-nav">
        {menu.map((item) => (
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

        {/* Дополнительно: обычная ссылка на профиль/настройки можно добавить при необходимости */}

        <button onClick={handleLogout} className="logout-button">
          <span className="nav-icon">🚪</span>
          <span className="nav-label">Logout</span>
        </button>
      </nav>
    </aside>
  )
}

export default Sidebar
