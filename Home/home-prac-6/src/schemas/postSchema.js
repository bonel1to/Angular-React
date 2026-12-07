import { z } from 'zod'

function isTodayOrFuture(value) {
  const selectedDate = new Date(`${value}T00:00:00`)
  if (Number.isNaN(selectedDate.getTime())) return false

  const today = new Date()
  today.setHours(0, 0, 0, 0)
  return selectedDate >= today
}

export const postSchema = z.object({
  title: z.string().trim().min(3, 'Минимум 3 символа').max(100, 'Максимум 100 символов'),
  body: z.string().trim().min(10, 'Минимум 10 символов').max(1000, 'Максимум 1000 символов'),
  userId: z.coerce.number().int().positive('Выберите автора'),
  tags: z.array(z.string().trim().min(2, 'Минимум 2 символа').max(20, 'Максимум 20 символов'))
    .min(1, 'Добавьте хотя бы один тег')
    .max(5, 'Можно добавить не более 5 тегов'),
  status: z.enum(['draft', 'published']),
  publishDate: z.string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, 'Укажите дату')
    .refine(isTodayOrFuture, 'Дата не может быть в прошлом'),
})

export function getTodayString() {
  const today = new Date()
  const offset = today.getTimezoneOffset()
  return new Date(today.getTime() - offset * 60_000).toISOString().slice(0, 10)
}

export const defaultPostValues = {
  title: '',
  body: '',
  userId: 1,
  tags: [''],
  status: 'draft',
  publishDate: getTodayString(),
}

export function toPostFormValues(post) {
  return {
    title: post.title ?? '',
    body: post.body ?? '',
    userId: post.userId ?? 1,
    tags: Array.isArray(post.tags) && post.tags.length ? post.tags : ['учёба'],
    status: post.status ?? 'published',
    publishDate: post.publishDate ?? getTodayString(),
  }
}
