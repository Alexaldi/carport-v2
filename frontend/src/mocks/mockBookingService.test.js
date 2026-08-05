import test from 'node:test'
import assert from 'node:assert/strict'
import {
  checkInBooking,
  completeServiceAndPromote,
} from './queueRules.js'

const booking = (id, status, checkedInAt = null) => ({
  id,
  status,
  checkedInAt,
  timeline: [],
})

test('check-in langsung dikerjakan ketika slot tersedia', () => {
  const result = checkInBooking(
    [booking('new', 'BOOKED'), booking('active', 'IN_PROGRESS')],
    'new',
    3,
    '2026-08-04T08:00:00.000Z',
  )

  assert.equal(result.find(({ id }) => id === 'new').status, 'IN_PROGRESS')
})

test('check-in masuk antrean ketika seluruh slot penuh', () => {
  const result = checkInBooking(
    [
      booking('new', 'BOOKED'),
      booking('active-1', 'IN_PROGRESS'),
      booking('active-2', 'IN_PROGRESS'),
      booking('active-3', 'IN_PROGRESS'),
    ],
    'new',
    3,
    '2026-08-04T08:00:00.000Z',
  )

  assert.equal(result.find(({ id }) => id === 'new').status, 'QUEUED')
})

test('kendaraan paling awal mengantre dipromosikan ketika slot bebas', () => {
  const result = completeServiceAndPromote(
    [
      booking('active', 'IN_PROGRESS'),
      booking('later', 'QUEUED', '2026-08-04T08:30:00.000Z'),
      booking('earlier', 'QUEUED', '2026-08-04T08:10:00.000Z'),
    ],
    'active',
    '2026-08-04T10:00:00.000Z',
  )

  assert.equal(result.find(({ id }) => id === 'active').status, 'READY_FOR_PICKUP')
  assert.equal(result.find(({ id }) => id === 'earlier').status, 'IN_PROGRESS')
  assert.equal(result.find(({ id }) => id === 'later').status, 'QUEUED')
})

test('antrean tidak dipromosikan jika kapasitas baru masih terlampaui', () => {
  const result = completeServiceAndPromote(
    [
      booking('completed', 'IN_PROGRESS'),
      booking('active-1', 'IN_PROGRESS'),
      booking('active-2', 'IN_PROGRESS'),
      booking('queued', 'QUEUED', '2026-08-04T08:10:00.000Z'),
    ],
    'completed',
    '2026-08-04T10:00:00.000Z',
    2,
  )

  assert.equal(result.find(({ id }) => id === 'queued').status, 'QUEUED')
})
