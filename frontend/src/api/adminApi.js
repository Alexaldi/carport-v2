import { mockBookingService } from '../mocks/mockBookingService.js'

export const adminApi = {
  getDashboard: (filters) => mockBookingService.getDashboard(filters),
  getBooking: (id) => mockBookingService.getBooking(id),
  transitionBooking: (id, action) => mockBookingService.transitionBooking(id, action),
  getSettings: () => mockBookingService.getSettings(),
  saveSettings: (values) => mockBookingService.saveSettings(values),
  resetDemo: () => mockBookingService.resetDemo(),
}
