import { useMutation, useQueryClient } from '@tanstack/react-query'
import { Link, useParams } from 'react-router-dom'
import { updatePost } from '../api/posts.js'
import PostForm from '../components/PostForm.jsx'
import QueryState from '../components/QueryState.jsx'
import { toPostFormValues } from '../schemas/postSchema.js'
import { usePost } from '../hooks/usePosts.js'

function EditPostPage() {
  const { id: idParam } = useParams()
  const id = Number(idParam)
  const queryClient = useQueryClient()
  const postQuery = usePost(id)
  const updateMutation = useMutation({
    mutationFn: (values) => updatePost(id, values),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['posts'] }),
  })

  if (postQuery.isLoading || postQuery.isError || !Number.isInteger(id) || id < 1) {
    return (
      <main className="form-page">
        <QueryState loading={postQuery.isLoading} error={postQuery.isError || !Number.isInteger(id) || id < 1 ? postQuery.error ?? new Error('Пост не найден') : null} notFound />
        {!postQuery.isLoading && <Link to="/posts" className="back-link">← Все посты</Link>}
      </main>
    )
  }

  return (
    <main className="form-page">
      <Link to={`/posts/${id}`} className="back-link">← К посту</Link>
      <h1>Редактировать пост</h1>
      <PostForm
        key={id}
        mode="edit"
        initialData={toPostFormValues(postQuery.data)}
        onSubmit={(values) => updateMutation.mutateAsync(values)}
        isPending={updateMutation.isPending}
      />
    </main>
  )
}

export default EditPostPage
