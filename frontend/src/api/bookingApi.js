import { mockBookingService } from '../mocks/mockBookingService.js'

export const bookingApi = {
  create: (values) => mockBookingService.createBooking(values),
  findTracking: (credentials) => mockBookingService.findTracking(credentials),
  getTracking: (trackingToken) => mockBookingService.getTracking(trackingToken),
}
