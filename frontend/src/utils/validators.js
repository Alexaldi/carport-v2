import { toDateInputValue } from './dateFormatter.js'

export function normalizeWhatsApp(value) {
  return value.replace(/\D/g, '')
}

export function isValidWhatsApp(value) {
  return /^(?:62|0)8\d{8,11}$/.test(normalizeWhatsApp(value))
}

export function validateBookingForm(values) {
  const errors = {}
  const currentYear = new Date().getFullYear()
  const year = Number(values.vehicleYear)

  if (!values.customerName.trim()) errors.customerName = 'Masukkan nama pelanggan.'
  if (!isValidWhatsApp(values.whatsapp)) {
    errors.whatsapp = 'Gunakan nomor Indonesia, contoh 0812 3456 7890.'
  }
  if (!values.arrivalDate) {
    errors.arrivalDate = 'Pilih tanggal kedatangan.'
  } else if (values.arrivalDate < toDateInputValue()) {
    errors.arrivalDate = 'Tanggal kedatangan tidak boleh sebelum hari ini.'
  }
  if (!values.plateNumber.trim()) errors.plateNumber = 'Masukkan nomor polisi.'
  if (!values.vehicleMake.trim()) errors.vehicleMake = 'Masukkan merek kendaraan.'
  if (!values.vehicleModel.trim()) errors.vehicleModel = 'Masukkan model kendaraan.'
  if (!Number.isInteger(year) || year < 1980 || year > currentYear + 1) {
    errors.vehicleYear = `Masukkan tahun antara 1980 dan ${currentYear + 1}.`
  }
  if (!values.service) errors.service = 'Pilih layanan servis.'
  if (!values.complaint.trim()) errors.complaint = 'Ceritakan keluhan kendaraan secara singkat.'
  if (!values.consent) errors.consent = 'Setujui aturan antrean sebelum melanjutkan.'

  return errors
}

export function validateTrackingForm(values) {
  const errors = {}
  if (!values.bookingCode.trim()) errors.bookingCode = 'Masukkan kode booking.'
  if (!isValidWhatsApp(values.whatsapp)) {
    errors.whatsapp = 'Masukkan nomor WhatsApp yang dipakai saat booking.'
  }
  return errors
}
