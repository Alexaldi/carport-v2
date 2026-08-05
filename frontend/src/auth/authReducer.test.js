import test from 'node:test'
import assert from 'node:assert/strict'
import {
  AUTH_ACTIONS,
  authInitialState,
  authReducer,
} from './authReducer.js'

test('AUTH_SUCCESS menyimpan user dan menyelesaikan initialization', () => {
  const result = authReducer(authInitialState, {
    type: AUTH_ACTIONS.AUTH_SUCCESS,
    payload: { name: 'Admin Carport', email: 'admin@carport.id' },
  })

  assert.deepEqual(result, {
    user: { name: 'Admin Carport', email: 'admin@carport.id' },
    isAuthenticated: true,
    isInitializing: false,
    authError: null,
  })
})

test('AUTH_LOGOUT mengosongkan user dan status autentikasi', () => {
  const result = authReducer({
    user: { name: 'Admin Carport', email: 'admin@carport.id' },
    isAuthenticated: true,
    isInitializing: false,
    authError: null,
  }, { type: AUTH_ACTIONS.AUTH_LOGOUT })

  assert.deepEqual(result, {
    user: null,
    isAuthenticated: false,
    isInitializing: false,
    authError: null,
  })
})
