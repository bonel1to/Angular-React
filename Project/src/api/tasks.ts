import { z } from 'zod'
import { defaultTaskValues, type Task } from '../schemas/taskSchema'

const exampleListSchema = z.array(z.object({
  id: z.number(),
  title: z.string().trim().min(3).max(100),
  completed: z.boolean(),
}))

export async function getExampleTasks(signal: AbortSignal): Promise<Task[]> {
  const response = await fetch('https://jsonplaceholder.typicode.com/todos?_limit=5', { signal })
  if (!response.ok) throw new Error(`Запрос завершился с кодом ${response.status}.`)

  const examples = exampleListSchema.parse(await response.json())
  return examples.map((example) => ({
    ...defaultTaskValues,
    id: `example-${example.id}`,
    title: example.title,
    description: `Пример задачи № ${example.id} из JSONPlaceholder.`,
    completed: example.completed,
    favorite: false,
  }))
}
