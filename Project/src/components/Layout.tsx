import { Link, NavLink, Outlet } from 'react-router-dom'

export default function Layout() {
  return (
    <>
      <header className="site-header">
        <div className="container header-content">
          <Link className="brand" to="/">
            <span className="brand-icon" aria-hidden="true">✓</span>
            Трекер задач
          </Link>
          <nav aria-label="Основная навигация">
            <NavLink end to="/">Обзор</NavLink>
            <NavLink to="/tasks">Задачи</NavLink>
            <NavLink to="/settings">Настройки</NavLink>
          </nav>
        </div>
      </header>
      <main className="container page">
        <Outlet />
      </main>
    </>
  )
}
