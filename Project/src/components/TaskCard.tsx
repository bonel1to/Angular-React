import { memo } from 'react'
import { Link } from 'react-router-dom'
import { priorityNames, projectNames, type Task } from '../schemas/taskSchema'
import { formatDate } from '../utils/formatDate'

interface TaskCardProps {
  task: Task
  onToggle: (id: string) => void
  onFavorite: (id: string) => void
  onDelete: (id: string) => void
}

export default memo(function TaskCard({ task, onToggle, onFavorite, onDelete }: TaskCardProps) {
  return (
    <li className="task-card">
      <div className="task-card-main">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggle(task.id)}
          aria-label={`Выполнена: ${task.title}`}
        />
        <div className="task-card-content">
          <Link className={task.completed ? 'task-title completed' : 'task-title'} to={`/tasks/${task.id}`} state={{ fromList: true }}>
            {task.title}
          </Link>
          <div className="task-meta">
            <span className="tag">{projectNames[task.project]}</span>
            <span className={`tag priority-${task.priority}`}>{priorityNames[task.priority]}</span>
            {task.dueDate && <time dateTime={task.dueDate}>{formatDate(task.dueDate)}</time>}
          </div>
        </div>
        <button
          className="button favorite-button"
          type="button"
          aria-label={`Избранное: ${task.title}`}
          aria-pressed={task.favorite}
          onClick={() => onFavorite(task.id)}
        >
          <span aria-hidden="true">{task.favorite ? '★' : '☆'}</span>
        </button>
      </div>
      <div className="task-actions">
        <Link to={`/tasks/${task.id}/edit`} state={{ fromList: true }}>Редактировать</Link>
        <button className="text-button danger" type="button" onClick={() => {
          if (window.confirm(`Удалить задачу «${task.title}»?`)) onDelete(task.id)
        }}>Удалить</button>
      </div>
    </li>
  )
})
