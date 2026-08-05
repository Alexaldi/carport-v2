import { DEMO_ADMIN } from '../data/mockData.js'

const AUTH_STORAGE_KEY = 'carport.demo.session'
const wait = () => new Promise((resolve) => setTimeout(resolve, 180))

export const mockAuthService = {
  async login({ email, password }) {
    await wait()
    if (email.trim().toLowerCase() !== DEMO_ADMIN.email || password !== DEMO_ADMIN.password) {
      throw new Error('Email atau password demo tidak sesuai.')
    }

    const user = { name: DEMO_ADMIN.name, email: DEMO_ADMIN.email }
    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(user))
    return user
  },

  async getCurrentUser() {
    await wait()
    const storedUser = localStorage.getItem(AUTH_STORAGE_KEY)
    return storedUser ? JSON.parse(storedUser) : null
  },

  async logout() {
    await wait()
    localStorage.removeItem(AUTH_STORAGE_KEY)
  },
}
