import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import BookingForm from '../../components/booking/BookingForm.jsx'
import BookingSummary from '../../components/booking/BookingSummary.jsx'
import { ROUTES } from '../../constants/routes.js'
import { useCreateBooking } from '../../hooks/useBookings.js'
import { validateBookingForm } from '../../utils/validators.js'

const initialValues = {
  customerName: '', whatsapp: '', arrivalDate: '', plateNumber: '', vehicleMake: '',
  vehicleModel: '', vehicleYear: '', service: '', complaint: '', photo: null, consent: false,
}

export default function BookingPage() {
  const navigate = useNavigate()
  const createBooking = useCreateBooking()
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState({})
  const [reviewing, setReviewing] = useState(false)

  function handleChange(event) {
    const { name, type, checked, files, value } = event.target
    let nextValue = type === 'checkbox' ? checked : type === 'file' ? files[0] ?? null : value
    if (name === 'plateNumber') nextValue = nextValue.toUpperCase()
    setValues((current) => ({ ...current, [name]: nextValue }))
    setErrors((current) => ({ ...current, [name]: undefined }))
  }

  function handleReview(event) {
    event.preventDefault()
    const nextErrors = validateBookingForm(values)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length) {
      requestAnimationFrame(() => document.querySelector('[aria-invalid="true"]')?.focus())
      return
    }
    setReviewing(true)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  async function handleConfirm() {
    try {
      const booking = await createBooking.mutateAsync(values)
      sessionStorage.setItem('carport.lastBooking', JSON.stringify(booking))
      navigate(ROUTES.BOOKING_SUCCESS, { state: { booking } })
    } catch {
      // Pesan mutation ditampilkan di panel ringkasan.
    }
  }

  return (
    <section className="section page-section">
      <div className="container narrow-container">
        <div className="page-heading">
          <span className="eyebrow">Booking Servis</span>
          <h1>{reviewing ? 'Periksa ringkasan booking' : 'Isi data kendaraan'}</h1>
          <p>{reviewing ? 'Pastikan data berikut sudah benar sebelum dikonfirmasi.' : 'Pilih tanggal kedatangan. Waktu pengerjaan ditentukan setelah check-in.'}</p>
        </div>

        {reviewing ? (
          <div className="form-section review-panel stack-lg">
            <BookingSummary booking={values} />
            {createBooking.isError && <div className="inline-alert" role="alert">{createBooking.error.message}</div>}
            <div className="review-actions">
              <button className="button button-secondary" type="button" onClick={() => setReviewing(false)} disabled={createBooking.isPending}>Ubah Data</button>
              <button className="button button-primary" type="button" onClick={handleConfirm} disabled={createBooking.isPending}>
                {createBooking.isPending ? 'Menyimpan Booking…' : 'Konfirmasi Booking'}
              </button>
            </div>
          </div>
        ) : <BookingForm values={values} errors={errors} onChange={handleChange} onSubmit={handleReview} />}
      </div>
    </section>
  )
}
