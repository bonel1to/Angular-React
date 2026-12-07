import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <main className="container not-found">
      <h1>404</h1>
      <p>Страница не найдена.</p>
      <Link className="button primary" to="/">На обзор</Link>
    </main>
  )
}
