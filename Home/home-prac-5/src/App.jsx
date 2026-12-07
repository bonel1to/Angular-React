import { Link, Route, Routes } from 'react-router-dom'
import AdminPage from './components/AdminPage.jsx'
import CartPage from './components/CartPage.jsx'
import HomePage from './components/HomePage.jsx'
import Layout from './components/Layout.jsx'
import ProtectedRoute from './components/ProtectedRoute.jsx'
import { AuthProvider } from './context/AuthContext.jsx'
import { CartProvider } from './context/CartContext.jsx'
import { TasksProvider } from './context/TasksContext.jsx'
import { ThemeProvider } from './context/ThemeContext.jsx'
import './App.css'

function NotFound() {
  return <main className="page-content"><section className="small-demo"><h1>Страница не найдена</h1><Link to="/">На главную</Link></section></main>
}

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <CartProvider>
          <TasksProvider>
            <Routes>
              <Route element={<Layout />}>
                <Route path="/" element={<HomePage />} />
                <Route path="/cart" element={<CartPage />} />
                <Route path="/admin" element={<ProtectedRoute><AdminPage /></ProtectedRoute>} />
                <Route path="*" element={<NotFound />} />
              </Route>
            </Routes>
          </TasksProvider>
        </CartProvider>
      </AuthProvider>
    </ThemeProvider>
  )
}

export default App
