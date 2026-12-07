function UserList({ users, selectedId, onSelect, loading, error }) {
  if (loading) return <p>Загрузка пользователей...</p>
  if (error) return <p className="error">Ошибка: {error}</p>
  if (users.length === 0) return <p>Пользователей нет.</p>

  return (
    <ul className="user-list">
      {users.map((user) => (
        <li key={user.id}>
          <button
            className={selectedId === user.id ? 'user-button selected' : 'user-button'}
            onClick={() => onSelect(user.id)}
          >
            {user.name}
          </button>
        </li>
      ))}
    </ul>
  )
}

export default UserList
