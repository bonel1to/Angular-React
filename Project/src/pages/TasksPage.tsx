import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import TaskCard from '../components/TaskCard'
import TaskForm from '../components/TaskForm'
import { useTasks } from '../context/TasksContext'
import { useDebounce } from '../hooks/useDebounce'
import { projectIds, projectNames, type TaskFormValues } from '../schemas/taskSchema'

const filters = [
  { value: 'all', label: 'Все' },
  { value: 'active', label: 'Активные' },
  { value: 'completed', label: 'Выполненные' },
] as const

export default function TasksPage() {
  const { tasks, addTask, toggleCompleted, toggleFavorite, deleteTask } = useTasks()
  const [params, setParams] = useSearchParams()
  const [search, setSearch] = useState('')
  const [savedTask, setSavedTask] = useState('')
  const query = useDebounce(search)
  const filter = filters.find((item) => item.value === params.get('filter'))?.value ?? 'all'
  const project = projectIds.find((id) => id === params.get('project')) ?? ''
  const favoritesOnly = params.get('favorite') === '1'

  const visibleTasks = useMemo(() => {
    const text = query.trim().toLocaleLowerCase('ru')
    return tasks.filter((task) => {
      if (filter === 'active' && task.completed) return false
      if (filter === 'completed' && !task.completed) return false
      if (project && task.project !== project) return false
      if (favoritesOnly && !task.favorite) return false
      return task.title.toLocaleLowerCase('ru').includes(text)
    })
  }, [tasks, query, filter, project, favoritesOnly])

  function setFilter(key: string, value: string) {
    const next = new URLSearchParams(params)
    if (value) next.set(key, value)
    else next.delete(key)
    setParams(next)
  }

  function handleAdd(values: TaskFormValues) {
    addTask(values)
    setSavedTask(values.title)
  }

  return (
    <>
      <header className="page-heading"><h1>Задачи</h1></header>
      <div className="tasks-grid">
        <section aria-label="Список задач">
          <div className="panel filter-panel">
            <label>
              Поиск по названию
              <input type="search" value={search} onChange={(event) => setSearch(event.target.value)} />
            </label>
            <div className="filter-buttons" role="group" aria-label="Статус">
              {filters.map(({ value, label }) => (
                <button
                  type="button"
                  className="button small"
                  key={value}
                  aria-pressed={filter === value}
                  onClick={() => setFilter('filter', value === 'all' ? '' : value)}
                >
                  {label}
                </button>
              ))}
            </div>
            <div className="filter-options">
              <label>
                Проект
                <select value={project} onChange={(event) => setFilter('project', event.target.value)}>
                  <option value="">Все проекты</option>
                  {projectIds.map((id) => <option key={id} value={id}>{projectNames[id]}</option>)}
                </select>
              </label>
              <label className="checkbox-label">
                <input type="checkbox" checked={favoritesOnly} onChange={(event) => setFilter('favorite', event.target.checked ? '1' : '')} />
                Только избранные
              </label>
            </div>
          </div>
          {visibleTasks.length > 0 ? (
            <ul className="task-list">
              {visibleTasks.map((task) => (
                <TaskCard
                  key={task.id}
                  task={task}
                  onToggle={toggleCompleted}
                  onFavorite={toggleFavorite}
                  onDelete={deleteTask}
                />
              ))}
            </ul>
          ) : (
            <p className="panel empty">{tasks.length === 0 ? 'Пока нет задач.' : 'Подходящих задач нет.'}</p>
          )}
        </section>
        <section className="panel add-panel" aria-labelledby="add-task-title">
          <h2 id="add-task-title">Новая задача</h2>
          <TaskForm onSave={handleAdd} />
          {savedTask && <p className="save-status" role="status">Добавлено: {savedTask}</p>}
        </section>
      </div>
    </>
  )
}
