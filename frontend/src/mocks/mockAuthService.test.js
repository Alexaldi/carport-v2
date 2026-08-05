import test from 'node:test'
import assert from 'node:assert/strict'
import { mockAuthService } from './mockAuthService.js'

function createMemoryStorage() {
  const data = new Map()
  return {
    getItem: (key) => data.get(key) ?? null,
    setItem: (key, value) => data.set(key, String(value)),
    removeItem: (key) => data.delete(key),
    clear: () => data.clear(),
    storedValues: () => [...data.values()],
  }
}

test.beforeEach(() => {
  Object.defineProperty(globalThis, 'localStorage', {
    configurable: true,
    value: createMemoryStorage(),
  })
})

test.after(() => {
  delete globalThis.localStorage
})

test('getCurrentUser memulihkan sesi mock yang tersimpan', async () => {
  await mockAuthService.login({ email: 'admin@carport.id', password: 'carport123' })

  const user = await mockAuthService.getCurrentUser()

  assert.deepEqual(user, { name: 'Admin Carport', email: 'admin@carport.id' })
})

test('login mock berhasil dan tidak menyimpan password', async () => {
  const user = await mockAuthService.login({
    email: 'admin@carport.id',
    password: 'carport123',
  })

  assert.deepEqual(user, { name: 'Admin Carport', email: 'admin@carport.id' })
  assert.equal(localStorage.storedValues().join(''), JSON.stringify(user))
})

test('login mock gagal untuk kredensial yang salah', async () => {
  await assert.rejects(
    mockAuthService.login({ email: 'admin@carport.id', password: 'salah' }),
    /Email atau password demo tidak sesuai/,
  )
  assert.deepEqual(localStorage.storedValues(), [])
})
