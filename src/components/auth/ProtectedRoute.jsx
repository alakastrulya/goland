// src/components/auth/ProtectedRoute.jsx
import { Navigate } from "react-router-dom";
import { useSelector } from "react-redux";

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, loading } = useSelector((state) => state.auth);
  console.log("ProtectedRoute - isAuthenticated:", isAuthenticated, "loading:", loading, "Path:", window.location.pathname);
  if (loading) return null;
  if (!isAuthenticated) {
    console.warn("Redirecting to /login due to isAuthenticated:", isAuthenticated);
    return <Navigate to="/login" replace />;
  }
  return children;
};

export default ProtectedRoute;