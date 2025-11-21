"use client"

import { useState, useEffect } from "react"
import { useDispatch, useSelector } from "react-redux"
import { loginUser, clearMessages } from "../../redux/features/authSlice"
import { useNavigate } from "react-router-dom"
import { initializeCsrf } from "../../services/api" // Добавьте этот импорт

const LoginModal = ({ isOpen, onClose }) => {
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { loading, error, success, isAuthenticated } = useSelector((state) => state.auth)

  useEffect(() => {
    // Инициализируем CSRF при открытии модалки
    if (isOpen) {
      initializeCsrf().then(() => {
        console.log("CSRF initialized for login")
      })
    }
    dispatch(clearMessages())
    return () => dispatch(clearMessages())
  }, [dispatch, isOpen])

  useEffect(() => {
    if (success && isAuthenticated) {
      console.log("Login successful, isAuthenticated:", isAuthenticated)
      navigate("/dashboard")
    }
  }, [success, isAuthenticated, navigate])

  const handleSubmit = async (e) => {
    e.preventDefault()
    dispatch(clearMessages())
    
    // Гарантируем свежий CSRF токен перед отправкой
    await initializeCsrf()
    dispatch(loginUser({ username, password }))
      .unwrap()
      .then(() => console.log("Login successful"))
      .catch((err) => console.warn("Login failed:", err))
  }

  if (!isOpen) return null

  return (
    <div className="login-modal">
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Username or Email</label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Enter username or email"
            required
          />
        </div>
        <div>
          <label>Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
            required
          />
        </div>
        {error && <div className="error-message">{error}</div>}
        {success && <div className="success-message">Login successful!</div>}
        <button type="submit" disabled={loading}>
          {loading ? "Loading..." : "Login"}
        </button>
        <div style={{ marginTop: "1rem", textAlign: "center", color: "white" }}>
          <p>
            Not registered yet?{" "}
            <a href="/register" style={{ color: "#93d385" }}>
              Create an account
            </a>
          </p>
        </div>
      </form>
    </div>
  )
}

export default LoginModal