import { STATUS_META } from '../constants/bookingStatuses.js'

export function getStatusMeta(status) {
  return STATUS_META[status] ?? {
    label: 'Status tidak dikenal',
    description: 'Status kendaraan belum tersedia.',
    nextAction: 'Hubungi bengkel untuk informasi lebih lanjut.',
  }
}
