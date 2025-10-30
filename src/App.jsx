// src/App.jsx
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { Provider } from "react-redux";
import { store } from "./redux/store";
import Login from "./pages/regist/Login";
import Register from "./pages/regist/Register";
import Layout from "./components/Layout/Layout";
// import ProtectedRoute from "./components/auth/ProtectedRoute";
import Dashboard from "./pages/dashboard/Dashboard";
import Habits from "./pages/dashboard/Habits";
import AboutUsPages from "./pages/about/AboutUsPages";
import "./App.css";
import "./styles/colors.css";
import AdminLogs from "./pages/admin/AdminLogs";
import AdminUsers from "./pages/admin/AdminUsers";

function App() {
  return (
    <Provider store={store}>
      <Router>
        <Routes>
          {/* Public routes */}
          <Route path="/" element={<AboutUsPages />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          

          {/* Protected routes with exact match */}
          <Route path="/users" element={
            // <ProtectedRoute>
              <Layout />
            // </ProtectedRoute>
            }>
            <Route index element={<Dashboard />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="habits" element={<Habits />} />
          </Route>
            <Route path="/admin" element={
              // <AdminRoute>
                <Layout />
              // </AdminRoute>
            }>
          <Route path="users" element={<AdminUsers />} />
          <Route path="logs" element={<AdminLogs />} />
        </Route>
          {/* Redirect unmatched paths to login */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </Provider>
  );
}

export default App;