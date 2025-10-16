// src/components/auth/RegisterModal.jsx
import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { registerUser, clearMessages } from "./../redux/features/authSlice";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import "./auth/AuthModal.css";

const MotionModalContent = motion.div;

const RegisterModal = ({ isOpen, onClose }) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");
  const [birthDate, setBirthDate] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordMismatch, setPasswordMismatch] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error, success } = useSelector((state) => state.auth);

  useEffect(() => {
    dispatch(clearMessages());
    return () => dispatch(clearMessages());
  }, [dispatch]);

  useEffect(() => {
    if (success) {
      setTimeout(() => {
        onClose();
        navigate("/login");
      }, 1000);
    }
  }, [success, onClose, navigate]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      setPasswordMismatch(true);
      return;
    }
    setPasswordMismatch(false);
    dispatch(clearMessages());
    dispatch(registerUser({ username, email, password, birth_date: birthDate }));
  };

  const handleClose = () => {
    onClose();
    navigate("/");
  };

  if (!isOpen) return null;

  return (
    <div
      className="modal-overlay"
      style={{
        backgroundImage: `url(/img.jpg)`,
        backgroundBlendMode: "overlay",
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center",
      }}
    >
      <MotionModalContent
        className="modal-content"
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -50 }}
        transition={{ duration: 0.3 }}
      >
        <div className="modal-header">
          <h2>Register</h2>
          <button
            onClick={handleClose}
            className="close-button"
            style={{
              position: "absolute",
              top: "10px",
              right: "10px",
              background: "transparent",
              border: "none",
              color: "#333",
              fontSize: "20px",
              cursor: "pointer",
            }}
          >
            ✖
          </button>
        </div>
        <div className="modal-body">
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="username">Username</label>
              <input
                type="text"
                id="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter username"
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter email"
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="birthDate">Birth Date</label>
              <input
                type="date"
                id="birthDate"
                value={birthDate}
                onChange={(e) => setBirthDate(e.target.value)}
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="confirmPassword">Confirm Password</label>
              <input
                type="password"
                id="confirmPassword"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Confirm your password"
                required
              />
            </div>
            {passwordMismatch && <p className="error-text">Passwords do not match</p>}
            {error && <p className="error-text">{error}</p>}
            {success && <p className="success-text">Registration successful!</p>}
            <button
              type="submit"
              className="submit-btn"
              disabled={loading || !username || !password || !confirmPassword}
            >
              {loading ? "Loading..." : "Register"}
            </button>
          </form>
          <div className="switch-auth-text">
            Already have an account? <a href="/login">Login here</a>
          </div>
        </div>
      </MotionModalContent>
    </div>
  );
};

export default RegisterModal;