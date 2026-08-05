import { useState } from 'react'
import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useAuth } from '../auth/useAuth.js'
import { ROUTES } from '../constants/routes.js'

const links = [
  { to: ROUTES.ADMIN_DASHBOARD, label: 'Dashboard' },
  { to: ROUTES.ADMIN_SETTINGS, label: 'Pengaturan' },
]

export default function AdminLayout() {
  const navigate = useNavigate()
  const { logout } = useAuth()
  const [isLoggingOut, setIsLoggingOut] = useState(false)

  async function handleLogout() {
    setIsLoggingOut(true)
    await logout()
    navigate(ROUTES.ADMIN_LOGIN, { replace: true })
  }

  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <div className="admin-sidebar-top">
          <div className="brand brand-light"><span className="brand-mark">C</span>Carport</div>
          <span className="admin-label">Area Admin</span>
        </div>
        <nav aria-label="Navigasi admin">
          {links.map((link) => <NavLink key={link.to} to={link.to}>{link.label}</NavLink>)}
        </nav>
        <button className="button button-ghost-light" type="button" onClick={handleLogout} disabled={isLoggingOut}>{isLoggingOut ? 'Keluar…' : 'Keluar'}</button>
      </aside>
      <div className="admin-main">
        <header className="admin-header">
          <div>
            <strong>Operasional Bengkel</strong>
            <span>Data prototype tersimpan di perangkat ini</span>
          </div>
          <button className="button button-secondary mobile-only" type="button" onClick={handleLogout} disabled={isLoggingOut}>{isLoggingOut ? 'Keluar…' : 'Keluar'}</button>
        </header>
        <nav className="admin-mobile-nav mobile-only" aria-label="Navigasi admin mobile">
          {links.map((link) => <NavLink key={link.to} to={link.to}>{link.label}</NavLink>)}
        </nav>
        <main className="admin-content" id="main-content"><Outlet /></main>
      </div>
    </div>
  )
}
