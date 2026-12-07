import { useQuery, useQueryClient } from '@tanstack/react-query'
import { getExampleTasks } from '../api/tasks'
import { useTasks } from '../context/TasksContext'

const examplesKey = ['example-tasks'] as const

export default function ExampleTasks() {
  const queryClient = useQueryClient()
  const { tasks, importTask } = useTasks()
  const examples = useQuery({
    queryKey: examplesKey,
    queryFn: ({ signal }) => getExampleTasks(signal),
    networkMode: 'always',
    staleTime: 30_000,
    retry: 1,
  })

  return (
    <section className="panel" aria-labelledby="example-tasks-title">
      <div className="section-heading">
        <h2 id="example-tasks-title">Примеры из API</h2>
        {examples.data && (
          <button
            type="button"
            className="button small"
            disabled={examples.isFetching}
            onClick={() => void queryClient.invalidateQueries({ queryKey: examplesKey })}
          >
            {examples.isFetching ? 'Обновление…' : 'Обновить'}
          </button>
        )}
      </div>
      <p className="muted">Добавьте пример в проект «Личное», чтобы попробовать трекер.</p>
      {examples.isPending && <p role="status">Загружаем примеры…</p>}
      {examples.isError && (
        <div className="api-error">
          <p role="alert">Не удалось загрузить примеры. Проверьте подключение к интернету.</p>
          <button type="button" className="button small" onClick={() => void examples.refetch()}>
            Повторить
          </button>
        </div>
      )}
      {examples.data?.length === 0 && <p>Примеров пока нет.</p>}
      {examples.data && examples.data.length > 0 && (
        <ul className="example-list">
          {examples.data.map((example) => {
            const imported = tasks.some((task) => task.id === example.id)
            return (
              <li key={example.id}>
                <span lang="en">{example.title}</span>
                <button
                  type="button"
                  className="button small"
                  disabled={imported}
                  onClick={() => importTask(example)}
                >
                  {imported ? 'Добавлено' : 'Добавить'}
                </button>
              </li>
            )
          })}
        </ul>
      )}
    </section>
  )
}
