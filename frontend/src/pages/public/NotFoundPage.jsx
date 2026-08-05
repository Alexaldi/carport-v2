import { Link } from 'react-router-dom'
import { ROUTES } from '../../constants/routes.js'

export default function NotFoundPage() {
  return <main className="section page-section"><div className="container compact-container empty-page"><span className="eyebrow">Halaman tidak ditemukan</span><h1>Alamat yang dibuka tidak tersedia</h1><p>Periksa kembali alamat atau kembali ke halaman utama Carport.</p><Link className="button button-primary" to={ROUTES.HOME}>Kembali ke Beranda</Link></div></main>
}
