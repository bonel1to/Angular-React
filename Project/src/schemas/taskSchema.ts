import { z } from 'zod'

export const projectIds = ['personal', 'work', 'study'] as const
export const priorities = ['low', 'medium', 'high'] as const

export const projectNames = {
  personal: 'Личное',
  work: 'Работа',
  study: 'Учёба',
}

export const priorityNames = {
  low: 'Низкий',
  medium: 'Средний',
  high: 'Высокий',
}

export const taskFormSchema = z.object({
  title: z.string().trim().min(3, 'Минимум 3 символа').max(100, 'Максимум 100 символов'),
  description: z.string().trim().min(10, 'Минимум 10 символов').max(500, 'Максимум 500 символов'),
  project: z.enum(projectIds),
  priority: z.enum(priorities),
  dueDate: z.union([z.literal(''), z.string().date('Укажите корректную дату')]),
})

export const taskListSchema = z.array(taskFormSchema.extend({
  id: z.string(),
  completed: z.boolean(),
  favorite: z.boolean(),
}))

export type TaskFormValues = z.infer<typeof taskFormSchema>
export type Task = z.infer<typeof taskListSchema>[number]

export const defaultTaskValues: TaskFormValues = {
  title: '',
  description: '',
  project: 'personal',
  priority: 'medium',
  dueDate: '',
}
