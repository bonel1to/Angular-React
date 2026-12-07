import { useMutation, useQueryClient } from '@tanstack/react-query'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { deletePost } from '../api/posts.js'
import QueryState from '../components/QueryState.jsx'
import { usePost } from '../hooks/usePosts.js'

function PostDetailPage() {
  const { id: idParam } = useParams()
  const id = Number(idParam)
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const { data: post, isLoading, isError } = usePost(id)
  const deleteMutation = useMutation({
    mutationFn: deletePost,
    onSuccess: async () => {
      queryClient.removeQueries({ queryKey: ['posts', id] })
      await queryClient.invalidateQueries({ queryKey: ['posts'] })
      navigate('/posts')
    },
  })

  if (isLoading || isError || !Number.isInteger(id) || id < 1) {
    return (
      <main>
        <QueryState loading={isLoading} error={isError || !Number.isInteger(id) || id < 1 ? new Error('Пост не найден') : null} notFound />
        {!isLoading && <Link to="/posts" className="back-link">← К списку постов</Link>}
      </main>
    )
  }

  return (
    <main className="detail-page">
      <Link to="/posts" className="back-link">← Все посты</Link>
      <article className="post-detail">
        <p className="eyebrow">Пост #{post.id} · автор {post.userId}</p>
        <h1>{post.title}</h1>
        <p className="detail-body">{post.body}</p>
        <p><strong>Статус:</strong> {post.status === 'draft' ? 'Черновик' : 'Опубликован'}</p>
        <p><strong>Дата публикации:</strong> {post.publishDate || 'не указана'}</p>
        <p><strong>Теги:</strong> {(post.tags ?? []).join(', ') || 'не указаны'}</p>
        <div className="post-actions">
          <Link className="button secondary" to={`/posts/${id}/edit`}>Редактировать</Link>
          <button className="button danger" type="button" disabled={deleteMutation.isPending} onClick={() => deleteMutation.mutate(id)}>
            {deleteMutation.isPending ? 'Удаление...' : 'Удалить'}
          </button>
        </div>
        {deleteMutation.isError && <p className="field-error">Не удалось удалить пост. Попробуйте ещё раз.</p>}
      </article>
    </main>
  )
}

export default PostDetailPage
