export const ROUTES = Object.freeze({
  HOME: '/',
  BOOKING: '/booking',
  BOOKING_SUCCESS: '/booking/success',
  TRACKING: '/tracking',
  ADMIN_LOGIN: '/admin/login',
  ADMIN_DASHBOARD: '/admin/dashboard',
  ADMIN_SETTINGS: '/admin/settings',
})

export const trackingRoute = (token) => `/tracking/${token}`
export const adminBookingRoute = (id) => `/admin/bookings/${id}`
