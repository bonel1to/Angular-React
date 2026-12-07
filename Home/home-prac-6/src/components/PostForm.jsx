import { useFieldArray, useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Link, useNavigate } from 'react-router-dom'
import { defaultPostValues, postSchema } from '../schemas/postSchema.js'

function PostForm({ initialData, mode = 'create', isPending, onSubmit }) {
  const navigate = useNavigate()
  const {
    register,
    control,
    handleSubmit,
    setError,
    formState: { errors, isValid, isSubmitting, isDirty },
  } = useForm({
    resolver: zodResolver(postSchema),
    mode: 'onChange',
    defaultValues: initialData ?? defaultPostValues,
  })
  const { fields, append, remove } = useFieldArray({ control, name: 'tags' })

  async function submitPost(values) {
    try {
      await onSubmit(values)
      navigate('/posts')
    } catch (error) {
      if (error.field && ['title', 'body', 'userId', 'tags', 'status', 'publishDate'].includes(error.field)) {
        setError(error.field, { type: 'server', message: error.message })
      } else {
        setError('root.serverError', { type: 'server', message: error.message || 'Не удалось сохранить пост' })
      }
    }
  }

  const tagArrayError = errors.tags?.root?.message || errors.tags?.message
  const saveDisabled = !isValid || isSubmitting || isPending || (mode === 'edit' && !isDirty)

  return (
    <form className="post-form" onSubmit={handleSubmit(submitPost)} noValidate>
      <label className="form-field">
        Заголовок
        <input {...register('title')} />
        {errors.title && <span className="field-error">{errors.title.message}</span>}
      </label>

      <label className="form-field">
        Текст поста
        <textarea rows="6" {...register('body')} />
        {errors.body && <span className="field-error">{errors.body.message}</span>}
      </label>

      <label className="form-field">
        ID автора
        <input type="number" {...register('userId')} />
        {errors.userId && <span className="field-error">{errors.userId.message}</span>}
      </label>

      <fieldset className="form-field tag-fieldset">
        <legend>Теги (от 1 до 5)</legend>
        {fields.map((field, index) => (
          <div className="tag-row" key={field.id}>
            <input aria-label={`Тег ${index + 1}`} {...register(`tags.${index}`)} />
            <button type="button" className="button secondary" onClick={() => remove(index)} disabled={fields.length === 1}>Удалить</button>
            {errors.tags?.[index] && <span className="field-error">{errors.tags[index].message}</span>}
          </div>
        ))}
        {tagArrayError && <span className="field-error">{tagArrayError}</span>}
        <button type="button" className="button secondary add-tag" onClick={() => append('')} disabled={fields.length >= 5}>Добавить тег</button>
      </fieldset>

      <label className="form-field">
        Статус
        <select {...register('status')}>
          <option value="draft">Черновик</option>
          <option value="published">Опубликован</option>
        </select>
        {errors.status && <span className="field-error">{errors.status.message}</span>}
      </label>

      <label className="form-field">
        Дата публикации
        <input type="date" {...register('publishDate')} />
        {errors.publishDate && <span className="field-error">{errors.publishDate.message}</span>}
      </label>

      {errors.root?.serverError && <p className="field-error">{errors.root.serverError.message}</p>}

      <div className="form-actions">
        <button className="button primary" type="submit" disabled={saveDisabled}>
          {isSubmitting || isPending ? 'Сохранение...' : mode === 'edit' ? 'Сохранить' : 'Создать пост'}
        </button>
        <Link className="button secondary" to="/posts">Отмена</Link>
      </div>
    </form>
  )
}

export default PostForm
