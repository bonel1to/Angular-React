import { useMutation, useQueryClient } from '@tanstack/react-query'
import { Link } from 'react-router-dom'
import { deletePost } from '../api/posts.js'
import QueryState from '../components/QueryState.jsx'
import { usePosts } from '../hooks/usePosts.js'

function PostsPage() {
  const queryClient = useQueryClient()
  const { data: posts = [], isLoading, isError, error, refetch } = usePosts()

  const deleteMutation = useMutation({
    mutationFn: deletePost,
    onMutate: async (id) => {
      await queryClient.cancelQueries({ queryKey: ['posts'] })
      const previous = queryClient.getQueryData(['posts'])
      queryClient.setQueryData(['posts'], (current = []) => current.filter((post) => post.id !== id))
      return { previous }
    },
    onError: (_error, _id, context) => {
      if (context?.previous) queryClient.setQueryData(['posts'], context.previous)
    },
    onSettled: () => queryClient.invalidateQueries({ queryKey: ['posts'] }),
  })

  if (isLoading || isError) {
    return <QueryState loading={isLoading} error={isError ? error : null} onRetry={refetch} />
  }

  return (
    <main>
      <div className="page-heading">
        <div><p className="eyebrow">Учебное приложение</p><h1>Посты</h1></div>
        <Link className="button primary" to="/posts/new">Создать пост</Link>
      </div>
      <p className="notice">JSONPlaceholder — учебный API. Он отвечает на создание и удаление, но не сохраняет изменения.</p>
      {deleteMutation.isError && <p className="field-error">Не удалось удалить пост. Список восстановлен.</p>}
      {posts.length === 0 ? <p className="message">Постов пока нет.</p> : (
        <div className="post-list">
          {posts.map((post) => (
            <article className="post-card" key={post.id}>
              <h2><Link to={`/posts/${post.id}`}>{post.title}</Link></h2>
              <p>{post.body.slice(0, 150)}{post.body.length > 150 ? '…' : ''}</p>
              <div className="post-actions">
                <Link className="button secondary" to={`/posts/${post.id}/edit`}>Редактировать</Link>
                <button className="button danger" type="button" onClick={() => deleteMutation.mutate(post.id)} disabled={deleteMutation.isPending}>
                  {deleteMutation.isPending ? 'Удаление...' : 'Удалить'}
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </main>
  )
}

export default PostsPage
