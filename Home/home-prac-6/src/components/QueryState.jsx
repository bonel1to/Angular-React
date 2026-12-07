function QueryState({ loading, error, onRetry, notFound = false }) {
  if (loading) return <p className="message">Загрузка...</p>
  if (error) {
    return (
      <div className="message error-message">
        <p>{notFound ? 'Пост не найден.' : `Ошибка загрузки: ${error.message}`}</p>
        {onRetry && <button className="button secondary" onClick={onRetry}>Повторить</button>}
      </div>
    )
  }
  return null
}

export default QueryState
