"use client"
import { useDispatch, useSelector } from "react-redux"
import { useNavigate } from "react-router-dom"
import { logoutUser } from "../../redux/features/authSlice"
import Button from "../UI/Button"
import "./Header.css"

const Header = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { user, isAuthenticated } = useSelector((state) => state.auth)

  const handleLogout = () => {
    dispatch(logoutUser())
    navigate("/login")
  }

  return (
    <header className="app-header">
      <div className="header-content">
        <div className="header-left">
          <h1 className="app-title">Habit Tracker</h1>
        </div>

        {isAuthenticated && (
          <div className="header-right">
            <span className="user-greeting">Hello, {user?.username || "User"}!</span>
            <Button variant="secondary" size="small" onClick={handleLogout}>
              Logout
            </Button>
          </div>
        )}
      </div>
    </header>
  )
}

export default Header
