import { NavLink, Outlet } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import { useTheme } from '../context/ThemeContext.jsx'

function Layout() {
  const { theme, toggleTheme } = useTheme()
  const { user, logout } = useAuth()

  return (
    <div className={`app theme-${theme}`}>
      <header className="topbar">
        <div>
          <strong>Home prac 5</strong>
          <nav>
            <NavLink end to="/">Задачи</NavLink>
            <NavLink to="/cart">Корзина</NavLink>
            {user?.isAdmin && <NavLink to="/admin">Админ</NavLink>}
          </nav>
        </div>
        <div className="topbar-actions">
          {user && <button className="plain-button" onClick={logout}>Выйти ({user.name})</button>}
          <button className="plain-button" onClick={toggleTheme}>
            {theme === 'light' ? 'Тёмная тема' : 'Светлая тема'}
          </button>
        </div>
      </header>
      <Outlet />
    </div>
  )
}

export default Layout
