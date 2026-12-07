import { useMutation, useQueryClient } from '@tanstack/react-query'
import { Link } from 'react-router-dom'
import { createPost } from '../api/posts.js'
import PostForm from '../components/PostForm.jsx'

function NewPostPage() {
  const queryClient = useQueryClient()
  const createMutation = useMutation({
    mutationFn: createPost,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['posts'] }),
  })

  return (
    <main className="form-page">
      <Link to="/posts" className="back-link">← Все посты</Link>
      <h1>Новый пост</h1>
      <PostForm onSubmit={(values) => createMutation.mutateAsync(values)} isPending={createMutation.isPending} />
    </main>
  )
}

export default NewPostPage
