import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'
import TaskForm from '../components/TaskForm'
import { useTasks } from '../context/TasksContext'
import { priorityNames, projectNames, type TaskFormValues } from '../schemas/taskSchema'
import { formatDate } from '../utils/formatDate'

export default function TaskDetailPage({ editing = false }: { editing?: boolean }) {
  const { id } = useParams()
  const navigate = useNavigate()
  const location = useLocation()
  const { tasks, updateTask, deleteTask } = useTasks()
  const task = tasks.find((item) => item.id === id)

  if (!task) {
    return (
      <section className="panel narrow">
        <h1>Задача не найдена</h1>
        <Link to="/tasks">К списку задач</Link>
      </section>
    )
  }

  const { id: taskId, title } = task
  const detailUrl = `/tasks/${taskId}`

  function handleSave(values: TaskFormValues) {
    updateTask(taskId, values)
    navigate(detailUrl, { replace: true, state: location.state })
  }

  function handleDelete() {
    if (window.confirm(`Удалить задачу «${title}»?`)) {
      deleteTask(taskId)
      navigate('/tasks', { replace: true })
    }
  }

  if (editing) {
    return (
      <section className="panel narrow">
        <h1>Редактирование задачи</h1>
        <TaskForm key={task.id} initialValues={task} onSave={handleSave} />
        <Link className="form-cancel" to={detailUrl} replace state={location.state}>Отмена</Link>
      </section>
    )
  }

  return (
    <article className="panel narrow">
      <button className="text-button back-button" type="button" onClick={() => {
        if (location.state?.fromList) navigate(-1)
        else navigate('/tasks')
      }}>← Назад</button>
      <h1>{task.title}</h1>
      <p className="description">{task.description}</p>
      <dl className="detail-list">
        <div><dt>Проект</dt><dd>{projectNames[task.project]}</dd></div>
        <div><dt>Приоритет</dt><dd>{priorityNames[task.priority]}</dd></div>
        <div><dt>Статус</dt><dd>{task.completed ? 'Выполнена' : 'Активна'}</dd></div>
        <div><dt>Срок</dt><dd>{task.dueDate ? <time dateTime={task.dueDate}>{formatDate(task.dueDate)}</time> : 'Без срока'}</dd></div>
        <div><dt>Избранное</dt><dd>{task.favorite ? 'Да' : 'Нет'}</dd></div>
      </dl>
      <div className="detail-actions">
        <Link className="button primary" to={`${detailUrl}/edit`} replace state={location.state}>Редактировать</Link>
        <button className="button danger" type="button" onClick={handleDelete}>Удалить</button>
      </div>
    </article>
  )
}
