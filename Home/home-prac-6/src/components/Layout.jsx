import { NavLink, Outlet } from 'react-router-dom'

function Layout() {
  return (
    <div className="app-shell">
      <header className="site-header">
        <div className="container header-content">
          <NavLink className="brand" to="/posts">Простой блог</NavLink>
          <nav><NavLink to="/posts">Посты</NavLink></nav>
        </div>
      </header>
      <div className="container page-content"><Outlet /></div>
    </div>
  )
}

export default Layout
