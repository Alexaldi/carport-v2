import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { LoadingState } from '../components/common/AsyncState.jsx'
import { ROUTES } from '../constants/routes.js'
import { useAuth } from './useAuth.js'

export default function ProtectedRoute() {
  const location = useLocation()
  const { isAuthenticated, isInitializing } = useAuth()

  // Tunggu restore selesai agar user dengan sesi aktif tidak sempat diarahkan ke login.
  if (isInitializing) {
    return <main className="login-page"><div className="login-panel"><LoadingState message="Memeriksa sesi admin…" /></div></main>
  }

  return isAuthenticated
    ? <Outlet />
    : <Navigate to={ROUTES.ADMIN_LOGIN} state={{ from: location }} replace />
}
