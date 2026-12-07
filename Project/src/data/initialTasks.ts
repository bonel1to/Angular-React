import type { Task } from '../schemas/taskSchema'

export const initialTasks: Task[] = [
  {
    id: 'first-study',
    title: 'Подготовиться к защите проекта',
    description: 'Показать создание задачи, поиск, переключение темы и сохранение после перезагрузки.',
    project: 'study',
    priority: 'high',
    dueDate: '',
    completed: false,
    favorite: true,
  },
  {
    id: 'first-work',
    title: 'Обновить план на неделю',
    description: 'Проверить приоритеты и записать ближайшие сроки.',
    project: 'work',
    priority: 'medium',
    dueDate: '',
    completed: false,
    favorite: false,
  },
  {
    id: 'first-personal',
    title: 'Составить список покупок',
    description: 'Заглянуть в холодильник и записать, что нужно купить.',
    project: 'personal',
    priority: 'low',
    dueDate: '',
    completed: true,
    favorite: false,
  },
]
