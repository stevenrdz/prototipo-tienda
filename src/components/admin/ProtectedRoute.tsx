import { Navigate } from 'react-router-dom'
import { useAuth } from '../../contexts/useAuth.ts'

export function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user, loading, isConfigured } = useAuth()

  if (!isConfigured) {
    return <>{children}</>
  }

  if (loading) {
    return <section className="admin-shell">Validando acceso...</section>
  }

  if (!user) {
    return <Navigate to="/admin/login" replace />
  }

  return <>{children}</>
}
