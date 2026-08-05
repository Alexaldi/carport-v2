import { BOOKING_STATUS } from '../constants/bookingStatuses.js'

function addTimeline(booking, status, at) {
  return {
    ...booking,
    status,
    timeline: [...booking.timeline, { status, at }],
  }
}

export function checkInBooking(bookings, bookingId, capacity, now) {
  const target = bookings.find(({ id }) => id === bookingId)
  if (!target || target.status !== BOOKING_STATUS.BOOKED) {
    throw new Error('Booking tidak dapat di-check-in.')
  }

  const activeCount = bookings.filter(
    ({ status }) => status === BOOKING_STATUS.IN_PROGRESS,
  ).length
  const nextStatus = activeCount < capacity
    ? BOOKING_STATUS.IN_PROGRESS
    : BOOKING_STATUS.QUEUED

  return bookings.map((item) => item.id === bookingId
    ? { ...addTimeline(item, nextStatus, now), checkedInAt: now }
    : item)
}

export function completeServiceAndPromote(bookings, bookingId, now, capacity = Infinity) {
  const target = bookings.find(({ id }) => id === bookingId)
  if (!target || target.status !== BOOKING_STATUS.IN_PROGRESS) {
    throw new Error('Booking tidak sedang dikerjakan.')
  }

  const activeAfterCompletion = bookings.filter(({ id, status }) => (
    id !== bookingId && status === BOOKING_STATUS.IN_PROGRESS
  )).length
  const nextQueuedId = activeAfterCompletion < capacity
    ? bookings
      .filter(({ status }) => status === BOOKING_STATUS.QUEUED)
      .sort((a, b) => a.checkedInAt.localeCompare(b.checkedInAt))[0]?.id
    : undefined

  return bookings.map((item) => {
    if (item.id === bookingId) {
      return addTimeline(item, BOOKING_STATUS.READY_FOR_PICKUP, now)
    }
    if (item.id === nextQueuedId) {
      return addTimeline(item, BOOKING_STATUS.IN_PROGRESS, now)
    }
    return item
  })
}
