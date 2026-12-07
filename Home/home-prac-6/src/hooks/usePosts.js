import { useQuery } from '@tanstack/react-query'
import { getPost, getPosts } from '../api/posts.js'

export function usePosts() {
  return useQuery({ queryKey: ['posts'], queryFn: getPosts })
}

export function usePost(id) {
  return useQuery({
    queryKey: ['posts', id],
    queryFn: () => getPost(id),
    enabled: Number.isInteger(id) && id > 0,
    retry: false,
  })
}
