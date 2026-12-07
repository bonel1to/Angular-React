import { createContext, useCallback, useContext, type ReactNode } from 'react'
import { initialTasks } from '../data/initialTasks'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { taskListSchema, type Task, type TaskFormValues } from '../schemas/taskSchema'

const TasksContext = createContext<{
  tasks: Task[]
  addTask: (values: TaskFormValues) => void
  updateTask: (id: string, values: TaskFormValues) => void
  toggleCompleted: (id: string) => void
  toggleFavorite: (id: string) => void
  deleteTask: (id: string) => void
  importTask: (task: Task) => void
  clearTasks: () => void
} | null>(null)

export function TasksProvider({ children }: { children: ReactNode }) {
  const [tasks, setTasks] = useLocalStorage('project:tasks', initialTasks, taskListSchema)

  function addTask(values: TaskFormValues) {
    const task = { ...values, id: crypto.randomUUID(), completed: false, favorite: false }
    setTasks((current) => [task, ...current])
  }

  function updateTask(id: string, values: TaskFormValues) {
    setTasks((current) => current.map((task) => task.id === id ? { ...task, ...values } : task))
  }

  const toggleCompleted = useCallback((id: string) => {
    setTasks((current) => current.map((task) => task.id === id ? { ...task, completed: !task.completed } : task))
  }, [setTasks])

  const toggleFavorite = useCallback((id: string) => {
    setTasks((current) => current.map((task) => task.id === id ? { ...task, favorite: !task.favorite } : task))
  }, [setTasks])

  const deleteTask = useCallback((id: string) => {
    setTasks((current) => current.filter((task) => task.id !== id))
  }, [setTasks])

  function importTask(task: Task) {
    setTasks((current) => current.some((item) => item.id === task.id) ? current : [task, ...current])
  }

  function clearTasks() {
    setTasks([])
  }

  return (
    <TasksContext.Provider value={{
      tasks, addTask, updateTask, toggleCompleted, toggleFavorite, deleteTask, importTask, clearTasks,
    }}>
      {children}
    </TasksContext.Provider>
  )
}

export function useTasks() {
  const context = useContext(TasksContext)
  if (!context) throw new Error('useTasks требует TasksProvider')
  return context
}
