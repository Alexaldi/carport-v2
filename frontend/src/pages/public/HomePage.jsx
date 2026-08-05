import { Link } from 'react-router-dom'
import { SERVICES } from '../../data/mockData.js'
import { ROUTES } from '../../constants/routes.js'

const steps = [
  ['1', 'Pilih tanggal dan isi data', 'Pilih hari kedatangan, lalu isi data kendaraan dan kebutuhan servis.'],
  ['2', 'Datang dan lakukan check-in', 'Tunjukkan kode booking kepada petugas saat kendaraan tiba.'],
  ['3', 'Pantau status kendaraan', 'Cek proses kendaraan dari ponsel tanpa perlu membuat akun.'],
]

export default function HomePage() {
  return (
    <>
      <section className="hero-section">
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="eyebrow">Servis kendaraan lebih jelas</span>
            <h1>Booking hari kedatangan, lalu pantau kendaraan Anda.</h1>
            <p>Isi data singkat tanpa membuat akun. Urutan pengerjaan mengikuti waktu check-in di bengkel.</p>
            <div className="cluster hero-actions">
              <Link className="button button-primary" to={ROUTES.BOOKING}>Booking Servis</Link>
              <Link className="button button-secondary" to={ROUTES.TRACKING}>Cek Status Kendaraan</Link>
            </div>
          </div>
          <aside className="workshop-info" aria-label="Informasi bengkel">
            <span className="info-label">Carport Bandung</span>
            <h2>Datang sesuai hari booking</h2>
            <p>Petugas akan melakukan check-in dan memberi tahu posisi antrean kendaraan.</p>
            <dl>
              <div><dt>Jam operasional</dt><dd>Senin–Sabtu<br />08.00–17.00 WIB</dd></div>
              <div><dt>WhatsApp</dt><dd><a href="https://wa.me/6281234567890">0812-3456-7890</a></dd></div>
            </dl>
          </aside>
        </div>
      </section>

      <section className="section" aria-labelledby="steps-heading">
        <div className="container">
          <div className="section-heading"><span className="eyebrow">Cara booking</span><h2 id="steps-heading">Tiga langkah sederhana</h2></div>
          <ol className="steps-grid">
            {steps.map(([number, title, copy]) => (
              <li key={number}><span>{number}</span><div><h3>{title}</h3><p>{copy}</p></div></li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section-muted" aria-labelledby="services-heading">
        <div className="container service-layout">
          <div className="section-heading"><span className="eyebrow">Layanan bengkel</span><h2 id="services-heading">Kebutuhan servis harian</h2><p>Pilih layanan utama saat booking. Petugas akan memeriksa kebutuhan tambahan setelah kendaraan datang.</p></div>
          <ul className="service-list">{SERVICES.map((service) => <li key={service}>{service}</li>)}</ul>
        </div>
      </section>

      <section className="section">
        <div className="container callout">
          <div><h2>Sudah punya kode booking?</h2><p>Lihat apakah kendaraan masih mengantre, sedang dikerjakan, atau siap diambil.</p></div>
          <Link className="button button-primary" to={ROUTES.TRACKING}>Cek Status</Link>
        </div>
      </section>
    </>
  )
}
