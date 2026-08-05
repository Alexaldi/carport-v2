import { useState } from 'react'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../../auth/useAuth.js'
import { LoadingState } from '../../components/common/AsyncState.jsx'
import { ROUTES } from '../../constants/routes.js'
import { DEMO_ADMIN } from '../../data/mockData.js'

export default function AdminLoginPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const {
    authError,
    clearAuthError,
    isAuthenticated,
    isInitializing,
    login,
  } = useAuth()
  const [values, setValues] = useState({ email: '', password: '' })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const destination = location.state?.from?.pathname || ROUTES.ADMIN_DASHBOARD

  if (isInitializing) {
    return <main className="login-page"><div className="login-panel"><LoadingState message="Memeriksa sesi admin…" /></div></main>
  }
  if (isAuthenticated) return <Navigate to={destination} replace />

  function handleChange(event) {
    const { name, value } = event.target
    setValues((current) => ({ ...current, [name]: value }))
    clearAuthError()
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setIsSubmitting(true)
    try {
      await login(values)
      navigate(destination, { replace: true })
    } catch {
      // AuthContext menyediakan pesan error untuk form.
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <main className="login-page">
      <div className="login-panel">
        <div className="brand"><span className="brand-mark">C</span>Carport</div>
        <div className="page-heading"><span className="eyebrow">Area Admin</span><h1>Masuk ke operasional bengkel</h1><p>Gunakan akun demo untuk melihat dan mengubah alur booking prototype.</p></div>
        <form className="stack" onSubmit={handleSubmit}>
          <div className="field-group"><label htmlFor="adminEmail">Email</label><input id="adminEmail" name="email" type="email" autoComplete="username" value={values.email} onChange={handleChange} required /></div>
          <div className="field-group"><label htmlFor="adminPassword">Password</label><input id="adminPassword" name="password" type="password" autoComplete="current-password" value={values.password} onChange={handleChange} required /></div>
          {authError && <div className="inline-alert" role="alert">{authError}</div>}
          <button className="button button-primary" type="submit" disabled={isSubmitting}>{isSubmitting ? 'Memeriksa Akun…' : 'Masuk'}</button>
        </form>
        <div className="demo-credentials"><strong>Akun demo</strong><span>Email: {DEMO_ADMIN.email}</span><span>Password: {DEMO_ADMIN.password}</span></div>
      </div>
    </main>
  )
}
