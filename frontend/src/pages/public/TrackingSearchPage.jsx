import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { trackingRoute } from '../../constants/routes.js'
import { useFindTracking } from '../../hooks/useBookings.js'
import { validateTrackingForm } from '../../utils/validators.js'

export default function TrackingSearchPage() {
  const navigate = useNavigate()
  const findTracking = useFindTracking()
  const [values, setValues] = useState({ bookingCode: '', whatsapp: '' })
  const [errors, setErrors] = useState({})

  function handleChange(event) {
    const { name, value } = event.target
    setValues((current) => ({ ...current, [name]: name === 'bookingCode' ? value.toUpperCase() : value }))
    setErrors((current) => ({ ...current, [name]: undefined }))
  }

  async function handleSubmit(event) {
    event.preventDefault()
    const nextErrors = validateTrackingForm(values)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length) return
    try {
      const booking = await findTracking.mutateAsync(values)
      navigate(trackingRoute(booking.trackingToken))
    } catch {
      // Pesan mutation ditampilkan di bawah form.
    }
  }

  return (
    <section className="section page-section">
      <div className="container compact-container">
        <div className="page-heading"><span className="eyebrow">Cek Status Kendaraan</span><h1>Pantau proses servis</h1><p>Masukkan kode booking dan nomor WhatsApp yang digunakan saat booking.</p></div>
        <form className="form-section stack" onSubmit={handleSubmit} noValidate>
          <div className="field-group"><label htmlFor="bookingCode">Kode booking</label><input id="bookingCode" name="bookingCode" autoCapitalize="characters" placeholder="Contoh: CP-DEMO-001" value={values.bookingCode} onChange={handleChange} aria-invalid={Boolean(errors.bookingCode)} aria-describedby={errors.bookingCode ? 'bookingCode-error' : undefined} />{errors.bookingCode && <span className="field-error" id="bookingCode-error">{errors.bookingCode}</span>}</div>
          <div className="field-group"><label htmlFor="trackingWhatsapp">Nomor WhatsApp</label><input id="trackingWhatsapp" name="whatsapp" type="tel" placeholder="Contoh: 0812 3456 7890" value={values.whatsapp} onChange={handleChange} aria-invalid={Boolean(errors.whatsapp)} aria-describedby={errors.whatsapp ? 'trackingWhatsapp-error' : undefined} />{errors.whatsapp && <span className="field-error" id="trackingWhatsapp-error">{errors.whatsapp}</span>}</div>
          {findTracking.isError && <div className="inline-alert" role="alert">{findTracking.error.message}</div>}
          <button className="button button-primary" type="submit" disabled={findTracking.isPending}>{findTracking.isPending ? 'Mencari Booking…' : 'Lihat Status Kendaraan'}</button>
          <div className="demo-hint"><strong>Coba data demo</strong><span>Kode: CP-DEMO-001 · WhatsApp: 081223451001</span></div>
        </form>
      </div>
    </section>
  )
}
