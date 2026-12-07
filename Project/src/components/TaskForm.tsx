import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import {
  defaultTaskValues,
  priorities,
  priorityNames,
  projectIds,
  projectNames,
  taskFormSchema,
  type TaskFormValues,
} from '../schemas/taskSchema'

interface TaskFormProps {
  onSave: (values: TaskFormValues) => void
  initialValues?: TaskFormValues
}

export default function TaskForm({ onSave, initialValues }: TaskFormProps) {
  const { register, handleSubmit, reset, formState: { errors } } = useForm<TaskFormValues>({
    resolver: zodResolver(taskFormSchema),
    defaultValues: initialValues ?? defaultTaskValues,
  })

  function save(values: TaskFormValues) {
    onSave(values)
    if (!initialValues) reset()
  }

  return (
    <form className="task-form" onSubmit={handleSubmit(save)} noValidate>
      <label>
        Название
        <input {...register('title')} maxLength={100} aria-invalid={Boolean(errors.title)} />
        {errors.title && <span className="field-error" role="alert">{errors.title.message}</span>}
      </label>
      <label>
        Описание
        <textarea {...register('description')} rows={3} maxLength={500} aria-invalid={Boolean(errors.description)} />
        {errors.description && <span className="field-error" role="alert">{errors.description.message}</span>}
      </label>
      <div className="form-columns">
        <label>
          Проект
          <select {...register('project')}>
            {projectIds.map((id) => <option key={id} value={id}>{projectNames[id]}</option>)}
          </select>
        </label>
        <label>
          Приоритет
          <select {...register('priority')}>
            {priorities.map((id) => <option key={id} value={id}>{priorityNames[id]}</option>)}
          </select>
        </label>
      </div>
      <label>
        Срок <span className="muted">(необязательно)</span>
        <input {...register('dueDate')} type="date" aria-invalid={Boolean(errors.dueDate)} />
        {errors.dueDate && <span className="field-error" role="alert">{errors.dueDate.message}</span>}
      </label>
      <button className="button primary" type="submit">{initialValues ? 'Сохранить' : 'Добавить задачу'}</button>
    </form>
  )
}
