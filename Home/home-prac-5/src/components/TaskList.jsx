import { useMemo, useState } from 'react'
import { useTasks } from '../hooks/useTasks.js'
import { useDebounce } from '../hooks/useDebounce.js'
import TaskItem from './TaskItem.jsx'

function TaskList() {
  const tasks = useTasks()
  const [filter, setFilter] = useState('all')
  const [query, setQuery] = useState('')
  const debouncedQuery = useDebounce(query, 500)

  const visibleTasks = useMemo(() => {
    const normalizedQuery = debouncedQuery.trim().toLocaleLowerCase('ru')
    return tasks.filter((task) => {
      const matchesStatus = filter === 'active' ? !task.done : filter === 'done' ? task.done : true
      return matchesStatus && task.text.toLocaleLowerCase('ru').includes(normalizedQuery)
    })
  }, [tasks, filter, debouncedQuery])

  const isTyping = query !== debouncedQuery

  const doneCount = tasks.filter((task) => task.done).length
  const filters = [
    { value: 'all', label: 'Все' },
    { value: 'active', label: 'Активные' },
    { value: 'done', label: 'Выполненные' },
  ]

  return (
    <section className="list-section">
      <div className="list-heading">
        <h2>Задачи</h2>
        <p>Всего: {tasks.length} · Выполнено: {doneCount}</p>
      </div>

      <div className="filters" aria-label="Фильтр задач">
        {filters.map((item) => (
          <button
            key={item.value}
            className={filter === item.value ? 'filter-button active' : 'filter-button'}
            type="button"
            onClick={() => setFilter(item.value)}
          >
            {item.label}
          </button>
        ))}
      </div>

      <label className="search-field">
        Поиск задач
        <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Начните вводить название" />
      </label>
      {isTyping && <p className="typing-message">Ищем…</p>}

      {visibleTasks.length === 0 ? (
        <p className="empty-message">{tasks.length === 0 ? 'Пока нет задач — добавьте первую.' : 'Подходящих задач нет.'}</p>
      ) : (
        <ul className="task-list">
          {visibleTasks.map((task) => <TaskItem key={task.id} task={task} />)}
        </ul>
      )}
    </section>
  )
}

export default TaskList
