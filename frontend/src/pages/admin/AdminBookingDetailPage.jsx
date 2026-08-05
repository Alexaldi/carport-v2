import { Link, useParams } from 'react-router-dom'
import BookingAction from '../../components/booking/BookingAction.jsx'
import { ErrorState, LoadingState } from '../../components/common/AsyncState.jsx'
import StatusBadge from '../../components/status/StatusBadge.jsx'
import StatusTimeline from '../../components/status/StatusTimeline.jsx'
import { ROUTES } from '../../constants/routes.js'
import { useAdminBooking } from '../../hooks/useBookings.js'
import { formatDate, formatDateTime } from '../../utils/dateFormatter.js'

export default function AdminBookingDetailPage() {
  const { id } = useParams()
  const bookingQuery = useAdminBooking(id)

  if (bookingQuery.isLoading) return <LoadingState message="Memuat detail booking…" />
  if (bookingQuery.isError) return <ErrorState error={bookingQuery.error} onRetry={bookingQuery.refetch} />

  const booking = bookingQuery.data
  return (
    <div className="stack-lg">
      <Link className="back-link" to={ROUTES.ADMIN_DASHBOARD}>← Kembali ke Dashboard</Link>
      <div className="detail-heading"><div><span className="eyebrow">{booking.bookingCode}</span><div className="cluster"><h1>{booking.plateNumber}</h1><StatusBadge status={booking.status} /></div><p>{booking.vehicleMake} {booking.vehicleModel} · {booking.vehicleYear}</p></div><BookingAction booking={booking} /></div>
      <div className="admin-detail-grid">
        <section className="detail-panel"><h2>Data pelanggan</h2><dl className="detail-list"><div><dt>Nama</dt><dd>{booking.customerName}</dd></div><div><dt>Nomor WhatsApp</dt><dd>{booking.whatsapp}</dd></div><div><dt>Tanggal booking</dt><dd>{formatDate(booking.arrivalDate)}</dd></div><div><dt>Waktu check-in</dt><dd>{booking.checkedInAt ? `${formatDateTime(booking.checkedInAt)} WIB` : 'Belum check-in'}</dd></div></dl></section>
        <section className="detail-panel"><h2>Data kendaraan</h2><dl className="detail-list"><div><dt>Kendaraan</dt><dd>{booking.vehicleMake} {booking.vehicleModel} ({booking.vehicleYear})</dd></div><div><dt>Nomor polisi</dt><dd>{booking.plateNumber}</dd></div><div><dt>Layanan</dt><dd>{booking.service}</dd></div><div><dt>Foto</dt><dd>{booking.hasPhoto ? 'Ada lampiran foto' : 'Tidak ada lampiran'}</dd></div></dl></section>
        <section className="detail-panel detail-complaint"><h2>Keluhan kendaraan</h2><p>{booking.complaint}</p></section>
        <section className="detail-panel"><h2>Timeline status</h2><StatusTimeline timeline={booking.timeline} /></section>
      </div>
    </div>
  )
}
