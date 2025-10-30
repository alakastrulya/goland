import { Navigate, Outlet } from "react-router-dom"
import { useSelector } from "react-redux"

const AdminRoute = () => {
  // const { isAuthenticated, user } = useSelector((state) => state.auth)
  // return isAuthenticated && user?.role === "admin" ? 
   return <Outlet />
    // : <Navigate to="/dashboard" />
}

export default AdminRoute
