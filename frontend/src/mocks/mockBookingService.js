import { BOOKING_STATUS } from '../constants/bookingStatuses.js'
import {
  DEFAULT_SETTINGS,
  MOCK_BOOKINGS,
} from '../data/mockData.js'
import { normalizeWhatsApp } from '../utils/validators.js'
import {
  checkInBooking,
  completeServiceAndPromote,
} from './queueRules.js'

const STORAGE_KEYS = Object.freeze({
  bookings: 'carport.demo.bookings',
  settings: 'carport.demo.settings',
})
const wait = () => new Promise((resolve) => setTimeout(resolve, 220))
const clone = (value) => structuredClone(value)

function read(key, fallback) {
  const stored = localStorage.getItem(key)
  if (stored) return JSON.parse(stored)
  const initial = clone(fallback)
  localStorage.setItem(key, JSON.stringify(initial))
  return initial
}

function write(key, value) {
  localStorage.setItem(key, JSON.stringify(value))
  return clone(value)
}

function getBookings() {
  return read(STORAGE_KEYS.bookings, MOCK_BOOKINGS)
}

function getSettingsValue() {
  return read(STORAGE_KEYS.settings, DEFAULT_SETTINGS)
}

function withQueuePositions(bookings) {
  const queue = bookings
    .filter(({ status }) => status === BOOKING_STATUS.QUEUED)
    .sort((a, b) => a.checkedInAt.localeCompare(b.checkedInAt))
  const positions = new Map(queue.map(({ id }, index) => [id, index + 1]))
  return bookings.map((booking) => ({
    ...booking,
    queuePosition: positions.get(booking.id) ?? null,
  }))
}

function appendStatus(bookings, id, fromStatus, toStatus, now) {
  const target = bookings.find((booking) => booking.id === id)
  if (!target || target.status !== fromStatus) {
    throw new Error('Status booking sudah berubah. Muat ulang data dan coba lagi.')
  }
  return bookings.map((booking) => booking.id === id ? {
    ...booking,
    status: toStatus,
    timeline: [...booking.timeline, { status: toStatus, at: now }],
  } : booking)
}

export const mockBookingService = {
  async createBooking(values) {
    await wait()
    const bookings = getBookings()
    const settings = getSettingsValue()
    const dailyCount = bookings.filter(
      ({ arrivalDate }) => arrivalDate === values.arrivalDate,
    ).length
    if (dailyCount >= settings.maxBookingsPerDay) {
      throw new Error('Booking pada tanggal tersebut sudah penuh. Pilih tanggal lain.')
    }

    const now = new Date().toISOString()
    const sequence = String(bookings.length + 1).padStart(3, '0')
    const booking = {
      ...values,
      id: crypto.randomUUID(),
      bookingCode: `CP-${values.arrivalDate.replaceAll('-', '')}-${sequence}`,
      trackingToken: crypto.randomUUID(),
      whatsapp: normalizeWhatsApp(values.whatsapp),
      plateNumber: values.plateNumber.trim().toUpperCase(),
      vehicleYear: Number(values.vehicleYear),
      hasPhoto: Boolean(values.photo),
      photo: undefined,
      status: BOOKING_STATUS.BOOKED,
      checkedInAt: null,
      timeline: [{ status: BOOKING_STATUS.BOOKED, at: now }],
    }
    write(STORAGE_KEYS.bookings, [...bookings, booking])
    return booking
  },

  async findTracking({ bookingCode, whatsapp }) {
    await wait()
    const booking = getBookings().find((item) => (
      item.bookingCode.toUpperCase() === bookingCode.trim().toUpperCase()
      && normalizeWhatsApp(item.whatsapp) === normalizeWhatsApp(whatsapp)
    ))
    if (!booking) throw new Error('Data booking tidak ditemukan. Periksa kembali kode dan nomor WhatsApp.')
    return booking
  },

  async getTracking(trackingToken) {
    await wait()
    const booking = withQueuePositions(getBookings()).find(
      (item) => item.trackingToken === trackingToken,
    )
    if (!booking) throw new Error('Tautan tracking tidak ditemukan atau sudah tidak berlaku.')
    return booking
  },

  async getDashboard({ date = '', search = '' } = {}) {
    await wait()
    const settings = getSettingsValue()
    const normalizedSearch = search.trim().toLowerCase()
    const allBookings = withQueuePositions(getBookings())
    const bookings = allBookings.filter((booking) => (
      (!date || booking.arrivalDate === date)
      && (!normalizedSearch
        || booking.plateNumber.toLowerCase().includes(normalizedSearch)
        || booking.customerName.toLowerCase().includes(normalizedSearch))
    ))
    const activeCount = allBookings.filter(
      ({ status }) => status === BOOKING_STATUS.IN_PROGRESS,
    ).length
    return {
      bookings,
      capacity: {
        active: activeCount,
        maximum: settings.maxConcurrentVehicles,
        available: Math.max(settings.maxConcurrentVehicles - activeCount, 0),
      },
    }
  },

  async getBooking(id) {
    await wait()
    const booking = withQueuePositions(getBookings()).find((item) => item.id === id)
    if (!booking) throw new Error('Booking tidak ditemukan.')
    return booking
  },

  async transitionBooking(id, action) {
    await wait()
    const now = new Date().toISOString()
    const bookings = getBookings()
    let nextBookings

    if (action === 'CHECK_IN') {
      nextBookings = checkInBooking(
        bookings,
        id,
        getSettingsValue().maxConcurrentVehicles,
        now,
      )
    } else if (action === 'MARK_READY') {
      nextBookings = completeServiceAndPromote(
        bookings,
        id,
        now,
        getSettingsValue().maxConcurrentVehicles,
      )
    } else if (action === 'MARK_DONE') {
      nextBookings = appendStatus(
        bookings,
        id,
        BOOKING_STATUS.READY_FOR_PICKUP,
        BOOKING_STATUS.DONE,
        now,
      )
    } else {
      throw new Error('Tindakan booking tidak dikenal.')
    }

    write(STORAGE_KEYS.bookings, nextBookings)
    return withQueuePositions(nextBookings).find((booking) => booking.id === id)
  },

  async getSettings() {
    await wait()
    return getSettingsValue()
  },

  async saveSettings(values) {
    await wait()
    return write(STORAGE_KEYS.settings, {
      maxBookingsPerDay: Number(values.maxBookingsPerDay),
      maxConcurrentVehicles: Number(values.maxConcurrentVehicles),
      openTime: values.openTime,
      closeTime: values.closeTime,
    })
  },

  async resetDemo() {
    await wait()
    write(STORAGE_KEYS.bookings, MOCK_BOOKINGS)
    write(STORAGE_KEYS.settings, DEFAULT_SETTINGS)
    return true
  },
}
