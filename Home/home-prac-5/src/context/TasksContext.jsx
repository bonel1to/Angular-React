import { createContext, useEffect, useReducer } from 'react'

const STORAGE_KEY = 'tasks-context:v1'
const ACTIONS = {
  ADD: 'ADD',
  TOGGLE: 'TOGGLE',
  DELETE: 'DELETE',
}

export const TasksContext = createContext(null)
export const TasksDispatchContext = createContext(null)

function tasksReducer(tasks, action) {
  switch (action.type) {
    case ACTIONS.ADD:
      return [action.payload, ...tasks]
    case ACTIONS.TOGGLE:
      return tasks.map((task) => (
        task.id === action.payload ? { ...task, done: !task.done } : task
      ))
    case ACTIONS.DELETE:
      return tasks.filter((task) => task.id !== action.payload)
    default:
      throw new Error(`Неизвестное действие: ${action.type}`)
  }
}

function getInitialTasks() {
  try {
    const savedTasks = localStorage.getItem(STORAGE_KEY)
    return savedTasks ? JSON.parse(savedTasks) : []
  } catch {
    return []
  }
}

export function TasksProvider({ children }) {
  const [tasks, dispatch] = useReducer(tasksReducer, [], getInitialTasks)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
    } catch (error) {
      console.warn('Не удалось сохранить задачи', error)
    }
  }, [tasks])

  return (
    <TasksContext.Provider value={tasks}>
      <TasksDispatchContext.Provider value={dispatch}>
        {children}
      </TasksDispatchContext.Provider>
    </TasksContext.Provider>
  )
}
