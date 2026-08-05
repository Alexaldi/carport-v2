export const ADMIN_QUERY_ROOTS = Object.freeze({
  dashboard: ['admin-dashboard'],
  bookings: ['admin-bookings'],
  settings: ['workshop-settings'],
})

export const queryKeys = Object.freeze({
  dashboard: (filters) => [...ADMIN_QUERY_ROOTS.dashboard, filters],
  adminBooking: (id) => [...ADMIN_QUERY_ROOTS.bookings, id],
  tracking: (token) => ['tracking', token],
  settings: ADMIN_QUERY_ROOTS.settings,
})
