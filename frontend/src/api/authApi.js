import { mockAuthService } from '../mocks/mockAuthService.js'

// Ganti delegasi di file ini saat endpoint auth Go sudah tersedia.
export const authApi = {
  login: (credentials) => mockAuthService.login(credentials),
  getCurrentUser: () => mockAuthService.getCurrentUser(),
  logout: () => mockAuthService.logout(),
}
