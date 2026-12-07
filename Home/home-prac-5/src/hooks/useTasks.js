import { useContext } from 'react'
import { TasksContext, TasksDispatchContext } from '../context/TasksContext.jsx'

export function useTasks() {
  const tasks = useContext(TasksContext)
  if (tasks === null) {
    throw new Error('useTasks нужно использовать внутри TasksProvider')
  }
  return tasks
}

export function useTasksDispatch() {
  const dispatch = useContext(TasksDispatchContext)
  if (dispatch === null) {
    throw new Error('useTasksDispatch нужно использовать внутри TasksProvider')
  }
  return dispatch
}
