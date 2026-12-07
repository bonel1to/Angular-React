import { Link } from 'react-router-dom'
import ExampleTasks from '../components/ExampleTasks'
import { useTasks } from '../context/TasksContext'
import { projectIds, projectNames } from '../schemas/taskSchema'

export default function DashboardPage() {
  const { tasks } = useTasks()
  const completed = tasks.filter((task) => task.completed).length

  return (
    <>
      <header className="page-heading">
        <h1>Обзор задач</h1>
        <Link className="button primary" to="/tasks">Перейти к задачам <span aria-hidden="true">→</span></Link>
      </header>
      <dl className="stats">
        <div className="panel stat">
          <dt>Всего задач</dt>
          <dd>{tasks.length}</dd>
        </div>
        <div className="panel stat stat-active">
          <dt>Активные</dt>
          <dd>{tasks.length - completed}</dd>
        </div>
        <div className="panel stat stat-done">
          <dt>Выполненные</dt>
          <dd>{completed}</dd>
        </div>
      </dl>
      <div className="dashboard-grid">
        <section className="panel" aria-labelledby="projects-title">
          <h2 id="projects-title">Проекты</h2>
          <ul className="project-list">
            {projectIds.map((id) => {
              const projectTasks = tasks.filter((task) => task.project === id)
              const projectCompleted = projectTasks.filter((task) => task.completed).length
              return (
                <li key={id}>
                  <Link to={`/tasks?project=${id}`}>
                    <span className={`project-dot ${id}`} aria-hidden="true" />
                    <span>
                      <strong>{projectNames[id]}</strong>
                      <small>Выполнено {projectCompleted} из {projectTasks.length}</small>
                    </span>
                    <span className="project-arrow" aria-hidden="true">→</span>
                  </Link>
                </li>
              )
            })}
          </ul>
        </section>
        <ExampleTasks />
      </div>
    </>
  )
}
