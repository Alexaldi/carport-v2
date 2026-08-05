import { Link } from 'react-router-dom'
import { adminBookingRoute } from '../../constants/routes.js'
import { formatDate, formatDateTime } from '../../utils/dateFormatter.js'
import StatusBadge from '../status/StatusBadge.jsx'
import BookingAction from './BookingAction.jsx'

export default function AdminBookingCard({ booking }) {
  return (
    <article className="admin-booking-card">
      <div className="booking-card-top">
        <div><Link to={adminBookingRoute(booking.id)}><h3>{booking.plateNumber}</h3></Link><span>{booking.customerName}</span></div>
        <StatusBadge status={booking.status} />
      </div>
      <dl className="booking-card-details">
        <div><dt>Kendaraan</dt><dd>{booking.vehicleMake} {booking.vehicleModel}</dd></div>
        <div><dt>{booking.checkedInAt ? 'Waktu check-in' : 'Tanggal booking'}</dt><dd>{booking.checkedInAt ? `${formatDateTime(booking.checkedInAt)} WIB` : formatDate(booking.arrivalDate)}</dd></div>
        <div><dt>Layanan</dt><dd>{booking.service}</dd></div>
      </dl>
      {booking.queuePosition && <div className="queue-number"><span>Urutan antrean</span><strong>#{booking.queuePosition}</strong></div>}
      <div className="booking-card-footer">
        <Link className="text-link" to={adminBookingRoute(booking.id)}>Lihat Detail</Link>
        <BookingAction booking={booking} />
      </div>
    </article>
  )
}
