import { Link, useParams } from 'react-router-dom'
import { ErrorState, LoadingState } from '../../components/common/AsyncState.jsx'
import StatusBadge from '../../components/status/StatusBadge.jsx'
import StatusTimeline from '../../components/status/StatusTimeline.jsx'
import { ROUTES } from '../../constants/routes.js'
import { useTracking } from '../../hooks/useBookings.js'
import { formatDate } from '../../utils/dateFormatter.js'
import { getStatusMeta } from '../../utils/statusFormatter.js'

export default function TrackingDetailPage() {
  const { trackingToken } = useParams()
  const tracking = useTracking(trackingToken)

  if (tracking.isLoading) return <section className="section"><div className="container"><LoadingState message="Memuat status kendaraan…" /></div></section>
  if (tracking.isError) return <section className="section"><div className="container compact-container"><ErrorState error={tracking.error} onRetry={tracking.refetch} /><Link className="text-link" to={ROUTES.TRACKING}>Kembali ke pencarian</Link></div></section>

  const booking = tracking.data
  const meta = getStatusMeta(booking.status)
  return (
    <section className="section page-section">
      <div className="container tracking-layout">
        <div className="tracking-main stack-lg">
          <div className="page-heading"><span className="eyebrow">Status Kendaraan</span><div className="cluster"><h1>{booking.plateNumber}</h1><StatusBadge status={booking.status} /></div><p>{booking.vehicleMake} {booking.vehicleModel} · Booking {formatDate(booking.arrivalDate)}</p></div>
          <section className="current-status"><span>Status sekarang</span><h2>{meta.label}</h2><p>{meta.description}</p>{booking.queuePosition && <strong>Nomor antrean: {booking.queuePosition}</strong>}</section>
          <section className="form-section"><h2>Perjalanan status</h2><StatusTimeline timeline={booking.timeline} /></section>
        </div>
        <aside className="tracking-aside stack">
          <div><span className="eyebrow">Yang perlu dilakukan</span><h2>{meta.nextAction}</h2></div>
          <dl className="mini-details"><div><dt>Kode booking</dt><dd>{booking.bookingCode}</dd></div><div><dt>Layanan</dt><dd>{booking.service}</dd></div><div><dt>Nomor WhatsApp</dt><dd>•••• {booking.whatsapp.slice(-4)}</dd></div></dl>
          <Link className="button button-secondary" to={ROUTES.TRACKING}>Cari Booking Lain</Link>
        </aside>
      </div>
    </section>
  )
}
