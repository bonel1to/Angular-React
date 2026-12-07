function UserDetails({ user, selectedId, loading, error }) {
  if (selectedId === null) return <p className="muted">Выберите пользователя из списка.</p>
  if (loading) return <p>Загрузка данных...</p>
  if (error) return <p className="error">Ошибка: {error}</p>
  if (!user) return <p>Данные пользователя не найдены.</p>

  return (
    <div className="user-details">
      <h3>{user.name}</h3>
      <p><strong>Email:</strong> {user.email}</p>
      <p><strong>Телефон:</strong> {user.phone}</p>
      <p><strong>Сайт:</strong> {user.website}</p>
      <p><strong>Компания:</strong> {user.company.name}</p>
      <p><strong>Город:</strong> {user.address.city}</p>
    </div>
  )
}

export default UserDetails
