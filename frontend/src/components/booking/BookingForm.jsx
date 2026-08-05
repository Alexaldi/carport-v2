import { SERVICES } from '../../data/mockData.js'
import { toDateInputValue } from '../../utils/dateFormatter.js'

function FieldError({ id, message }) {
  return message ? <span className="field-error" id={id}>{message}</span> : null
}

export default function BookingForm({ values, errors, onChange, onSubmit }) {
  const field = (name) => ({
    name,
    value: values[name],
    onChange,
    'aria-invalid': Boolean(errors[name]),
    'aria-describedby': errors[name] ? `${name}-error` : undefined,
  })

  return (
    <form className="booking-form stack-lg" onSubmit={onSubmit} noValidate>
      <section className="form-section" aria-labelledby="customer-heading">
        <div className="form-section-heading">
          <span>1</span><div><h2 id="customer-heading">Data pelanggan</h2><p>Kami memakai nomor ini untuk menghubungi Anda.</p></div>
        </div>
        <div className="form-grid">
          <div className="field-group">
            <label htmlFor="customerName">Nama pelanggan</label>
            <input id="customerName" autoComplete="name" placeholder="Contoh: Budi Santoso" {...field('customerName')} />
            <FieldError id="customerName-error" message={errors.customerName} />
          </div>
          <div className="field-group">
            <label htmlFor="whatsapp">Nomor WhatsApp</label>
            <input id="whatsapp" type="tel" inputMode="tel" autoComplete="tel" placeholder="Contoh: 0812 3456 7890" {...field('whatsapp')} />
            <FieldError id="whatsapp-error" message={errors.whatsapp} />
          </div>
        </div>
      </section>

      <section className="form-section" aria-labelledby="vehicle-heading">
        <div className="form-section-heading">
          <span>2</span><div><h2 id="vehicle-heading">Jadwal dan kendaraan</h2><p>Booking berdasarkan hari. Anda tidak perlu memilih jam.</p></div>
        </div>
        <div className="form-grid">
          <div className="field-group">
            <label htmlFor="arrivalDate">Tanggal kedatangan</label>
            <input id="arrivalDate" type="date" min={toDateInputValue()} {...field('arrivalDate')} />
            <FieldError id="arrivalDate-error" message={errors.arrivalDate} />
          </div>
          <div className="field-group">
            <label htmlFor="plateNumber">Nomor polisi</label>
            <input id="plateNumber" autoCapitalize="characters" placeholder="Contoh: D 1234 ABC" {...field('plateNumber')} />
            <FieldError id="plateNumber-error" message={errors.plateNumber} />
          </div>
          <div className="field-group">
            <label htmlFor="vehicleMake">Merek kendaraan</label>
            <input id="vehicleMake" placeholder="Contoh: Toyota" {...field('vehicleMake')} />
            <FieldError id="vehicleMake-error" message={errors.vehicleMake} />
          </div>
          <div className="field-group">
            <label htmlFor="vehicleModel">Model atau tipe</label>
            <input id="vehicleModel" placeholder="Contoh: Avanza" {...field('vehicleModel')} />
            <FieldError id="vehicleModel-error" message={errors.vehicleModel} />
          </div>
          <div className="field-group">
            <label htmlFor="vehicleYear">Tahun kendaraan</label>
            <input id="vehicleYear" type="number" inputMode="numeric" min="1980" max={new Date().getFullYear() + 1} placeholder="Contoh: 2020" {...field('vehicleYear')} />
            <FieldError id="vehicleYear-error" message={errors.vehicleYear} />
          </div>
        </div>
      </section>

      <section className="form-section" aria-labelledby="service-heading">
        <div className="form-section-heading">
          <span>3</span><div><h2 id="service-heading">Kebutuhan servis</h2><p>Ceritakan kondisi kendaraan agar petugas dapat bersiap.</p></div>
        </div>
        <div className="stack">
          <div className="field-group">
            <label htmlFor="service">Layanan</label>
            <select id="service" {...field('service')}>
              <option value="">Pilih layanan</option>
              {SERVICES.map((service) => <option key={service}>{service}</option>)}
            </select>
            <FieldError id="service-error" message={errors.service} />
          </div>
          <div className="field-group">
            <label htmlFor="complaint">Keluhan kendaraan</label>
            <textarea id="complaint" placeholder="Contoh: Rem depan berbunyi saat kendaraan berjalan pelan." {...field('complaint')} />
            <FieldError id="complaint-error" message={errors.complaint} />
          </div>
          <div className="field-group">
            <label htmlFor="photo">Foto kendaraan atau kerusakan <span className="optional">(opsional)</span></label>
            <input id="photo" name="photo" type="file" accept="image/*" onChange={onChange} />
            <small>Untuk prototype, foto hanya ditampilkan sebagai pilihan dan tidak diunggah.</small>
            {values.photo && <span className="selected-file">Dipilih: {values.photo.name}</span>}
          </div>
          <div className="consent-field">
            <input id="consent" name="consent" type="checkbox" checked={values.consent} onChange={onChange} aria-invalid={Boolean(errors.consent)} aria-describedby={errors.consent ? 'consent-error' : undefined} />
            <label htmlFor="consent">Saya memahami bahwa urutan pengerjaan mengikuti waktu check-in di bengkel.</label>
          </div>
          <FieldError id="consent-error" message={errors.consent} />
        </div>
      </section>

      <div className="form-submit-bar">
        <p>Periksa ringkasan sebelum booking dikonfirmasi.</p>
        <button className="button button-primary" type="submit">Lihat Ringkasan</button>
      </div>
    </form>
  )
}
