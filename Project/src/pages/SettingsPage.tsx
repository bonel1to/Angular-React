import { useState } from 'react'
import { useTasks } from '../context/TasksContext'
import { useTheme } from '../context/ThemeContext'

export default function SettingsPage() {
  const { theme, setTheme } = useTheme()
  const { clearTasks } = useTasks()
  const [resetDone, setResetDone] = useState(false)

  function reset() {
    if (window.confirm('Удалить все задачи и вернуть светлую тему?')) {
      clearTasks()
      setTheme('light')
      setResetDone(true)
    }
  }

  return (
    <>
      <header className="page-heading"><h1>Настройки</h1></header>
      <div className="settings">
        <section className="panel" aria-labelledby="theme-title">
          <h2 id="theme-title">Тема</h2>
          <div className="theme-options" role="group" aria-labelledby="theme-title">
            <label className="checkbox-label">
              <input type="radio" name="theme" checked={theme === 'light'} onChange={() => setTheme('light')} />
              Светлая
            </label>
            <label className="checkbox-label">
              <input type="radio" name="theme" checked={theme === 'dark'} onChange={() => setTheme('dark')} />
              Тёмная
            </label>
          </div>
        </section>
        <section className="panel" aria-labelledby="reset-title">
          <h2 id="reset-title">Данные приложения</h2>
          <p className="muted">Сброс удалит все задачи и вернёт светлую тему.</p>
          <button className="button danger" type="button" onClick={reset}>Сбросить данные</button>
          {resetDone && <p className="save-status" role="status">Данные сброшены.</p>}
        </section>
      </div>
    </>
  )
}
