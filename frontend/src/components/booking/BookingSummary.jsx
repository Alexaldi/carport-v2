import { formatDate } from '../../utils/dateFormatter.js'

export default function BookingSummary({ booking }) {
  const rows = [
    ['Nama pelanggan', booking.customerName],
    ['Nomor WhatsApp', booking.whatsapp],
    ['Tanggal kedatangan', formatDate(booking.arrivalDate)],
    ['Kendaraan', `${booking.vehicleMake} ${booking.vehicleModel} (${booking.vehicleYear})`],
    ['Nomor polisi', booking.plateNumber],
    ['Layanan', booking.service],
    ['Keluhan', booking.complaint],
    ['Foto', booking.photo ? booking.photo.name : 'Tidak dilampirkan'],
  ]

  return (
    <dl className="summary-list">
      {rows.map(([label, value]) => (
        <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
      ))}
    </dl>
  )
}
