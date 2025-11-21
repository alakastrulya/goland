  import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom"
  import { Provider } from "react-redux"
  import { store } from "./redux/store"
  import Login from "./pages/regist/Login"
  import Register from "./pages/regist/Register"
  import Layout from "./components/Layout/Layout"
  import ProtectedRoute from "./components/auth/ProtectedRoute"
  import AdminRoute from "./components/auth/AdminRoute"
  import Dashboard from "./pages/dashboard/Dashboard"
  import Habits from "./pages/dashboard/Habits"
  import AdminUsers from "./pages/admin/AdminUsers"
  import AdminLogs from "./pages/admin/AdminLogs"
  import AboutUsPages from "./pages/about/AboutUsPages"
  import "./App.css"
  import "./styles/colors.css"
  import { useEffect } from 'react'
  import { initializeCsrf } from './services/api'

  function App() {
    useEffect(() => {
      initializeCsrf().then(() => {
        console.log("CSRF token initialized globally")
      })
    }, [])

    return (
      <Provider store={store}>
        <Router>
          <Routes>
            <Route path="/" element={<AboutUsPages />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            <Route
              path="/app"
              element={
                <ProtectedRoute>
                  <Layout />
                </ProtectedRoute>
              }
            >
              <Route index element={<Navigate to="/app/dashboard" replace />} />
              <Route path="dashboard" element={<Dashboard />} />
              <Route path="habits" element={<Habits />} />

              {/* Admin routes */}
              <Route
                path="admin/users"
                element={
                  <AdminRoute>
                    <AdminUsers />
                  </AdminRoute>
                }
              />
              <Route
                path="admin/logs"
                element={
                  <AdminRoute>
                    <AdminLogs />
                  </AdminRoute>
                }
              />
            </Route>

            {/* Redirect unmatched paths to home */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Router>
      </Provider>
    )
  }

  export default App
