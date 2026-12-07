import { memo, useCallback } from 'react'
import { useTasksDispatch } from '../hooks/useTasks.js'

const TaskItem = memo(function TaskItem({ task }) {
  const dispatch = useTasksDispatch()

  console.log('render TaskItem', task.text)

  const handleToggle = useCallback(() => {
    dispatch({ type: 'TOGGLE', payload: task.id })
  }, [dispatch, task.id])

  const handleDelete = useCallback(() => {
    dispatch({ type: 'DELETE', payload: task.id })
  }, [dispatch, task.id])

  return (
    <li className="task-item">
      <label className={task.done ? 'task-label done' : 'task-label'}>
        <input type="checkbox" checked={task.done} onChange={handleToggle} />
        <span>{task.text}</span>
      </label>
      <button className="delete-button" type="button" onClick={handleDelete} aria-label={`Удалить: ${task.text}`}>
        Удалить
      </button>
    </li>
  )
})

export default TaskItem
