const API_URL = 'https://jsonplaceholder.typicode.com'

async function apiFetch(path, options = {}) {
  const response = await fetch(`${API_URL}${path}`, options)

  if (!response.ok) {
    throw new Error(`Ошибка запроса: HTTP ${response.status}`)
  }

  return response.json()
}

export function getUsers(signal) {
  return apiFetch('/users', { signal })
}

export function getUserById(id, signal) {
  return apiFetch(`/users/${id}`, { signal })
}
