const API_URL = 'https://jsonplaceholder.typicode.com'

async function request(path, options = {}) {
  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      ...(options.body ? { 'Content-Type': 'application/json' } : {}),
      ...options.headers,
    },
  })

  const data = await response.json().catch(() => null)
  if (!response.ok) {
    const error = new Error(data?.message || `HTTP ${response.status}: ${response.statusText}`)
    error.status = response.status
    error.field = data?.field
    throw error
  }

  return data
}

export function getPosts() {
  return request('/posts?_limit=10')
}

export async function getPost(id) {
  const post = await request(`/posts/${id}`)
  if (!post?.title) {
    const error = new Error('Пост не найден')
    error.status = 404
    throw error
  }
  return post
}

export function createPost(post) {
  return request('/posts', {
    method: 'POST',
    body: JSON.stringify(post),
  })
}

export function updatePost(id, post) {
  return request(`/posts/${id}`, {
    method: 'PUT',
    body: JSON.stringify({ ...post, id }),
  })
}

export function deletePost(id) {
  return request(`/posts/${id}`, { method: 'DELETE' })
}
