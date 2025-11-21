"use client"

import { useState, useEffect } from "react"
import { useDispatch, useSelector } from "react-redux"
import { registerUser, clearMessages } from "../../redux/features/authSlice"
import { useNavigate } from "react-router-dom"
import { initializeCsrf } from "../../services/api" // Добавьте этот импорт

const RegisterModal = ({ isOpen, onClose }) => {
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [email, setEmail] = useState("")
  const [birthDate, setBirthDate] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [passwordMismatch, setPasswordMismatch] = useState(false)

  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { loading, error, success } = useSelector((state) => state.auth)

  // Инициализируем CSRF при загрузке компонента
  useEffect(() => {
    initializeCsrf().then(() => {
      console.log("CSRF token initialized for register")
    })
    dispatch(clearMessages())
    return () => dispatch(clearMessages())
  }, [dispatch])

  useEffect(() => {
    if (success) {
      setTimeout(() => {
        navigate("/login")
      }, 1000)
    }
  }, [success, navigate])

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (password !== confirmPassword) {
      setPasswordMismatch(true)
      return
    }
    setPasswordMismatch(false)
    dispatch(clearMessages())
    
    try {
      // Дополнительно убеждаемся, что CSRF токен получен
      await initializeCsrf()
      console.log("CSRF token confirmed before register")
      
      dispatch(registerUser({ username, email, password, birth_date: birthDate }))
    } catch (csrfError) {
      console.error("CSRF initialization failed:", csrfError)
      dispatch(clearMessages())
    }
  }

  if (!isOpen) return null

  return (
    <div className="register-modal">
      <h2>Register</h2>
      <form onSubmit={handleSubmit}>
        {/* Остальной код остается без изменений */}
        <div>
          <label>Username</label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Enter your username"
            required
          />
        </div>
        <div>
          <label>Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            required
          />
        </div>
        <div>
          <label>Birth Date</label>
          <input type="date" value={birthDate} onChange={(e) => setBirthDate(e.target.value)} required />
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
        <div>
          <label>Confirm Password</label>
          <input
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="Confirm your password"
            required
          />
        </div>
        {passwordMismatch && <div className="error-message">Passwords do not match</div>}
        {error && <div className="error-message">{error}</div>}
        {success && <div className="success-message">Registration successful!</div>}
        <button type="submit" disabled={loading}>
          {loading ? "Loading..." : "Register"}
        </button>
        <div style={{ marginTop: "1rem", textAlign: "center", color: "white" }}>
          <p>
            Already have an account?{" "}
            <a href="/login" style={{ color: "lightblue" }}>
              Log in here
            </a>
          </p>
        </div>
      </form>
    </div>
  )
}

export default RegisterModal