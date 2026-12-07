import { useAuth } from '../context/AuthContext.jsx'

function AdminPage() {
  const { user } = useAuth()
  return (
    <main className="page-content">
      <section className="small-demo">
        <h1>Защищённая страница</h1>
        <p>Привет, {user.name}. Эта страница доступна только пользователю с ролью admin.</p>
      </section>
    </main>
  )
}

export default AdminPage
