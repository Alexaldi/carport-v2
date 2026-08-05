export const BOOKING_STATUS = Object.freeze({
  BOOKED: 'BOOKED',
  QUEUED: 'QUEUED',
  IN_PROGRESS: 'IN_PROGRESS',
  READY_FOR_PICKUP: 'READY_FOR_PICKUP',
  DONE: 'DONE',
  CANCELLED: 'CANCELLED',
  NO_SHOW: 'NO_SHOW',
})

export const STATUS_META = Object.freeze({
  BOOKED: {
    label: 'Belum datang',
    description: 'Booking berhasil dibuat. Silakan datang pada tanggal yang dipilih.',
    nextAction: 'Datang ke bengkel dan lakukan check-in.',
  },
  QUEUED: {
    label: 'Mengantre',
    description: 'Kendaraan sudah check-in dan menunggu slot pengerjaan.',
    nextAction: 'Silakan menunggu. Urutan mengikuti waktu check-in.',
  },
  IN_PROGRESS: {
    label: 'Sedang dikerjakan',
    description: 'Teknisi sedang mengerjakan kendaraan Anda.',
    nextAction: 'Pantau status ini. Kami akan memberi tahu saat kendaraan siap.',
  },
  READY_FOR_PICKUP: {
    label: 'Siap diambil',
    description: 'Pengerjaan selesai dan kendaraan siap diambil.',
    nextAction: 'Silakan datang ke bengkel untuk mengambil kendaraan.',
  },
  DONE: {
    label: 'Selesai',
    description: 'Kendaraan sudah diambil dan proses servis selesai.',
    nextAction: 'Terima kasih telah menggunakan layanan Carport.',
  },
  CANCELLED: {
    label: 'Dibatalkan',
    description: 'Booking ini telah dibatalkan.',
    nextAction: 'Buat booking baru bila Anda masih memerlukan servis.',
  },
  NO_SHOW: {
    label: 'Tidak datang',
    description: 'Kendaraan tidak check-in pada tanggal booking.',
    nextAction: 'Hubungi bengkel atau buat booking baru.',
  },
})

export const DASHBOARD_GROUPS = [
  { status: BOOKING_STATUS.BOOKED, title: 'Belum Datang' },
  { status: BOOKING_STATUS.QUEUED, title: 'Mengantre' },
  { status: BOOKING_STATUS.IN_PROGRESS, title: 'Sedang Dikerjakan' },
  { status: BOOKING_STATUS.READY_FOR_PICKUP, title: 'Siap Diambil' },
  { status: BOOKING_STATUS.DONE, title: 'Selesai' },
]

export const STATUS_ACTIONS = Object.freeze({
  BOOKED: {
    action: 'CHECK_IN',
    label: 'Check-in Kendaraan',
    title: 'Konfirmasi check-in kendaraan',
    message: 'Kendaraan akan langsung dikerjakan jika slot tersedia. Jika penuh, kendaraan masuk antrean.',
  },
  IN_PROGRESS: {
    action: 'MARK_READY',
    label: 'Tandai Siap Diambil',
    title: 'Tandai kendaraan siap diambil?',
    message: 'Status pelanggan akan berubah menjadi Siap Diambil. Antrean terawal akan otomatis mengisi slot yang bebas.',
  },
  READY_FOR_PICKUP: {
    action: 'MARK_DONE',
    label: 'Tandai Sudah Diambil',
    title: 'Konfirmasi kendaraan sudah diambil',
    message: 'Booking akan ditandai selesai setelah kendaraan diserahkan kepada pelanggan.',
  },
})
