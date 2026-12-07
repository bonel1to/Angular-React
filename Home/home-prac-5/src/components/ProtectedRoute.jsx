import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

function ProtectedRoute({ children }) {
  const { user } = useAuth()
  return user?.isAdmin ? children : <Navigate to="/" replace />
}

export default ProtectedRoute
