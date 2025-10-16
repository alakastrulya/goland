import Header from "./Header"
import Sidebar from "./Sidebar"
import "./Layout.css"

const Layout = ({ children }) => {
  return (
    <div className="app-layout">
      <Header />
      <div className="layout-container">
        <Sidebar />
        <main className="main-content">{children}</main>
      </div>
    </div>
  )
}

export default Layout
