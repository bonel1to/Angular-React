import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import './App.css'

type Session = { isAuthenticated: boolean; name: string | null }
type Dashboard = {
  user: string
  generatedAt: string
  items: { title: string; description: string; status: string }[]
}

const angularUrl = import.meta.env.DEV ? 'http://localhost:4200/' : '/angular/'

export default function App() {
  const [session, setSession] = useState<Session | null>(null)
  const [dashboard, setDashboard] = useState<Dashboard | null>(null)
  const [name, setName] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  async function loadSession() {
    const response = await fetch('/api/auth/session')
    if (!response.ok) throw new Error('Не удалось проверить сессию')

    const current: Session = await response.json()
    setSession(current)

    if (current.isAuthenticated) {
      const dashboardResponse = await fetch('/api/dashboard')
      if (!dashboardResponse.ok) throw new Error('Не удалось загрузить данные')
      setDashboard(await dashboardResponse.json())
    } else {
      setDashboard(null)
    }
  }

  useEffect(() => {
    loadSession()
      .catch(() => setError('Не удалось связаться с API. Проверьте, запущен ли сервер.'))
      .finally(() => setLoading(false))
  }, [])

  async function login(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError('')

    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name }),
      })

      if (!response.ok) {
        const body = await response.json()
        setError(body.message ?? 'Не удалось войти')
        return
      }

      await loadSession()
    } catch {
      setError('Не удалось связаться с API. Проверьте, запущен ли сервер.')
    }
  }

  async function logout() {
    setError('')
    try {
      await fetch('/api/auth/logout', { method: 'POST' })
      await loadSession()
    } catch {
      setError('Не удалось выйти из аккаунта')
    }
  }

  return (
    <main className="shell">
      <nav className="topbar">
        <a className="brand" href="/">Hybrid Hub</a>
        <div className="switcher" aria-label="Переключение интерфейса">
          <a className="active" href="/">React</a>
          <a href={angularUrl}>Angular</a>
        </div>
      </nav>

      <section className="hero">
        <div>
          <p className="eyebrow">ASP.NET CORE × REACT</p>
          <h1>Два интерфейса.<br /><span>Одна сессия.</span></h1>
          <p className="lead">React и Angular работают через общий API. Войдите здесь и откройте второй интерфейс без повторного входа.</p>
        </div>
        <div className="hero-mark" aria-hidden="true">R<span>+</span>A</div>
      </section>

      {loading ? (
        <section className="panel"><p>Проверяем сессию...</p></section>
      ) : session?.isAuthenticated ? (
        <section className="panel">
          <div className="panel-head">
            <div><p className="label">Активная сессия</p><h2>Привет, {session.name}</h2></div>
            <button className="button secondary" onClick={logout}>Выйти</button>
          </div>
          <div className="cards">
            {dashboard?.items.map((item, index) => (
              <article className="info-card" key={item.title}>
                <span className="number">0{index + 1}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <small>{item.status}</small>
              </article>
            ))}
          </div>
          {error && <p className="error">{error}</p>}
        </section>
      ) : (
        <section className="panel login-panel">
          <div>
            <p className="label">Демо-вход</p>
            <h2>Представьтесь системе</h2>
            <p>Пароль не нужен. Эта форма показывает работу общей cookie-сессии.</p>
          </div>
          <form onSubmit={login}>
            <label htmlFor="name">Ваше имя</label>
            <div className="input-row">
              <input
                id="name"
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Например, Алекс"
                minLength={2}
                maxLength={40}
                required
              />
              <button className="button">Войти</button>
            </div>
            {error && <p className="error">{error}</p>}
          </form>
        </section>
      )}

      <footer><span>React client</span><span>SharedAuth · ASP.NET Core API</span></footer>
    </main>
  )
}
