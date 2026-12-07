import { Link, Navigate, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import EditPostPage from './pages/EditPostPage.jsx'
import NewPostPage from './pages/NewPostPage.jsx'
import PostDetailPage from './pages/PostDetailPage.jsx'
import PostsPage from './pages/PostsPage.jsx'
import './App.css'

function NotFoundPage() {
  return (
    <main className="message">
      <h1>Страница не найдена</h1>
      <Link to="/posts">К списку постов</Link>
    </main>
  )
}

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Navigate to="/posts" replace />} />
        <Route path="/posts" element={<PostsPage />} />
        <Route path="/posts/new" element={<NewPostPage />} />
        <Route path="/posts/:id/edit" element={<EditPostPage />} />
        <Route path="/posts/:id" element={<PostDetailPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}

export default App
