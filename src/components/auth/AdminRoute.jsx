import { Navigate } from "react-router-dom"
import { useSelector } from "react-redux"

const AdminRoute = ({ children }) => {
  const { isAuthenticated, user } = useSelector((state) => state.auth)

  console.log("AdminRoute check:", { isAuthenticated, user }) 

  if (!isAuthenticated) {
    console.log("AdminRoute: Not authenticated")
    return <Navigate to="/login" replace />
  }

  if (!user || user.role !== "admin") {
    console.log("AdminRoute: Not admin", user?.role)
    return <Navigate to="/app/dashboard" replace />
  }

  console.log("AdminRoute: Admin access granted")
  return children
}

export default AdminRoute