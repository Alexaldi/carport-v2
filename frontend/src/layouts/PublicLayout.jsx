import { Link, NavLink, Outlet } from 'react-router-dom'
import { ROUTES } from '../constants/routes.js'

export default function PublicLayout() {
  return (
    <div className="site-shell">
      <header className="public-header">
        <div className="container public-nav">
          <Link className="brand" to={ROUTES.HOME} aria-label="Carport, kembali ke beranda">
            <span className="brand-mark" aria-hidden="true">C</span>
            Carport
          </Link>
          <nav aria-label="Navigasi utama">
            <NavLink to={ROUTES.TRACKING}>Cek Status</NavLink>
            <Link className="button button-primary button-small" to={ROUTES.BOOKING}>
              Booking Servis
            </Link>
          </nav>
        </div>
      </header>
      <main id="main-content">
        <Outlet />
      </main>
      <footer className="public-footer">
        <div className="container footer-content">
          <div>
            <strong>Carport</strong>
            <p>Booking servis yang jelas, tanpa perlu membuat akun.</p>
          </div>
          <div>
            <strong>Carport Bandung</strong>
            <p>Senin–Sabtu, 08.00–17.00 WIB</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
