import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ROUTES, trackingRoute } from '../../constants/routes.js'
import { formatDate } from '../../utils/dateFormatter.js'

function getStoredBooking() {
  const stored = sessionStorage.getItem('carport.lastBooking')
  return stored ? JSON.parse(stored) : null
}

export default function BookingSuccessPage() {
  const { state } = useLocation()
  const booking = state?.booking ?? getStoredBooking()
  const [copyLabel, setCopyLabel] = useState('Salin Kode')

  async function copyCode() {
    try {
      await navigator.clipboard.writeText(booking.bookingCode)
      setCopyLabel('Kode Tersalin')
    } catch {
      setCopyLabel('Salin Manual')
    }
  }

  if (!booking) {
    return (
      <section className="section page-section"><div className="container compact-container empty-page">
        <h1>Ringkasan booking belum tersedia</h1><p>Mulai booking baru atau cek booking yang sudah Anda miliki.</p>
        <div className="cluster"><Link className="button button-primary" to={ROUTES.BOOKING}>Booking Servis</Link><Link className="button button-secondary" to={ROUTES.TRACKING}>Cek Status</Link></div>
      </div></section>
    )
  }

  return (
    <section className="section page-section">
      <div className="container compact-container success-card">
        <div className="success-mark" aria-hidden="true">✓</div>
        <span className="eyebrow">Booking berhasil</span>
        <h1>Data booking sudah tersimpan</h1>
        <p>Simpan kode berikut dan tunjukkan kepada petugas saat datang ke bengkel.</p>
        <div className="booking-code"><span>Kode booking</span><strong>{booking.bookingCode}</strong><button className="button button-secondary" type="button" onClick={copyCode}>{copyLabel}</button></div>
        <dl className="receipt-details">
          <div><dt>Tanggal kedatangan</dt><dd>{formatDate(booking.arrivalDate)}</dd></div>
          <div><dt>Kendaraan</dt><dd>{booking.vehicleMake} {booking.vehicleModel} · {booking.plateNumber}</dd></div>
          <div><dt>Layanan</dt><dd>{booking.service}</dd></div>
        </dl>
        <div className="notice-box"><strong>Langkah berikutnya</strong><p>Datang pada tanggal yang dipilih dan lakukan check-in. Urutan pengerjaan mengikuti waktu check-in.</p></div>
        <div className="stack"><Link className="button button-primary" to={trackingRoute(booking.trackingToken)}>Pantau Status Kendaraan</Link><Link className="text-link" to={ROUTES.HOME}>Kembali ke Beranda</Link></div>
      </div>
    </section>
  )
}
