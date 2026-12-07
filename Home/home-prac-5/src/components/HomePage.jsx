import AddTask from './AddTask.jsx'
import LoginPanel from './LoginPanel.jsx'
import PreviousDemo from './PreviousDemo.jsx'
import TaskList from './TaskList.jsx'

function HomePage() {
  return (
    <main className="page-content">
      <header className="page-header">
        <p>Практика 9–10 · React</p>
        <h1>Todo с Context</h1>
        <span>Список сохраняется в браузере автоматически.</span>
      </header>
      <AddTask />
      <TaskList />
      <LoginPanel />
      <PreviousDemo />
    </main>
  )
}

export default HomePage
