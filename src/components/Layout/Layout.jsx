// src/components/Layout/Layout.jsx
import { Outlet } from "react-router-dom"
import Sidebar from "./Sidebar"
import "./Layout.css"

const Layout = () => {
  return (
    <div className="app-layout">
      <div className="layout-container">
        <Sidebar />
        <main className="main-content">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default Layout
