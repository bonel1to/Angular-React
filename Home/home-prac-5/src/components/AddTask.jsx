import { useState } from 'react'
import { useTasksDispatch } from '../hooks/useTasks.js'

function AddTask() {
  const dispatch = useTasksDispatch()
  const [text, setText] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    const trimmedText = text.trim()
    if (!trimmedText) return

    dispatch({
      type: 'ADD',
      payload: { id: crypto.randomUUID(), text: trimmedText, done: false },
    })
    setText('')
  }

  return (
    <form className="add-form" onSubmit={handleSubmit}>
      <input
        value={text}
        onChange={(event) => setText(event.target.value)}
        placeholder="Новая задача"
        aria-label="Новая задача"
      />
      <button type="submit">Добавить</button>
    </form>
  )
}

export default AddTask
