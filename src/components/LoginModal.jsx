// src/components/auth/LoginModal.jsx
import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { loginUser, clearMessages } from "./../redux/features/authSlice";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import "./auth/AuthModal.css";

const MotionModalContent = motion.div;

const LoginModal = ({ isOpen, onClose }) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error, success, isAuthenticated } = useSelector(
    (state) => state.auth
  );

  useEffect(() => {
    dispatch(clearMessages());
    return () => dispatch(clearMessages());
  }, [dispatch]);

  useEffect(() => {
    if (success) {
      console.log("Login successful, isAuthenticated:", isAuthenticated);
      onClose();
      navigate("/dashboard");
    }
  }, [success, isAuthenticated, onClose, navigate]);

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(clearMessages());
    dispatch(loginUser({ username, password }))
      .unwrap()
      .then(() => console.log("Login fulfilled, navigating to /dashboard"))
      .catch((err) => console.warn("Login failed:", err));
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
          <h2>Login</h2>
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
              <label htmlFor="username">Username or Email</label>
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
            {error && <p className="error-text">Login failed</p>}
            {success && <p className="success-text">Login successful!</p>}
            <button
              type="submit"
              className="submit-btn"
              disabled={loading || !username || !password}
            >
              {loading ? "Loading..." : "Login"}
            </button>
          </form>
          <div className="switch-auth-text">
            Not registered? <a href="/register">Create account</a>
          </div>
          <div className="switch-auth-text">
            <a href="/forgot-password">Forgot password?</a>
          </div>
        </div>
      </MotionModalContent>
    </div>
  );
};

export default LoginModal;