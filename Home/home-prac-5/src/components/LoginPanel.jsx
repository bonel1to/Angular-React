import { useState } from 'react'
import { useAuth } from '../context/AuthContext.jsx'

function LoginPanel() {
  const [name, setName] = useState('')
  const { user, login } = useAuth()

  if (user) {
    return <p className="signed-in">Выполнен вход: {user.name}. Доступ к /admin открыт.</p>
  }

  function handleSubmit(event) {
    event.preventDefault()
    const trimmedName = name.trim()
    if (trimmedName) login(trimmedName)
  }

  return (
    <form className="login-form" onSubmit={handleSubmit}>
      <h2>Авторизация Context</h2>
      <p>Демо-вход выдаёт роль администратора.</p>
      <div className="form-row">
        <input value={name} onChange={(event) => setName(event.target.value)} placeholder="Ваше имя" />
        <button type="submit" disabled={!name.trim()}>Войти</button>
      </div>
    </form>
  )
}

export default LoginPanel
