import {
  useCallback,
  useEffect,
  useMemo,
  useReducer,
} from 'react'
import { useQueryClient } from '@tanstack/react-query'
import { authApi } from '../api/authApi.js'
import { ADMIN_QUERY_ROOTS } from '../constants/queryKeys.js'
import {
  AUTH_ACTIONS,
  authInitialState,
  authReducer,
} from './authReducer.js'
import { AuthContext } from './authContext.js'

function getErrorMessage(error) {
  return error instanceof Error ? error.message : 'Proses autentikasi gagal.'
}

export function AuthProvider({ children }) {
  const [state, dispatch] = useReducer(authReducer, authInitialState)
  const queryClient = useQueryClient()

  const restoreSession = useCallback(async () => {
    dispatch({ type: AUTH_ACTIONS.AUTH_INITIALIZE })
    try {
      const user = await authApi.getCurrentUser()
      dispatch({ type: AUTH_ACTIONS.AUTH_SUCCESS, payload: user })
      return user
    } catch (error) {
      dispatch({ type: AUTH_ACTIONS.AUTH_FAILURE, payload: getErrorMessage(error) })
      return null
    }
  }, [])

  useEffect(() => {
    restoreSession()
  }, [restoreSession])

  const login = useCallback(async (credentials) => {
    dispatch({ type: AUTH_ACTIONS.AUTH_CLEAR_ERROR })
    try {
      const user = await authApi.login(credentials)
      dispatch({ type: AUTH_ACTIONS.AUTH_SUCCESS, payload: user })
      return user
    } catch (error) {
      dispatch({ type: AUTH_ACTIONS.AUTH_FAILURE, payload: getErrorMessage(error) })
      throw error
    }
  }, [])

  const logout = useCallback(async () => {
    try {
      await authApi.logout()
    } catch {
      // Client tetap keluar jika endpoint logout Go nanti sedang tidak tersedia.
    } finally {
      // Hanya cache admin yang dihapus; tracking dan receipt publik tetap tersedia.
      Object.values(ADMIN_QUERY_ROOTS).forEach((queryKey) => {
        queryClient.removeQueries({ queryKey })
      })
      dispatch({ type: AUTH_ACTIONS.AUTH_LOGOUT })
    }
  }, [queryClient])

  const clearAuthError = useCallback(() => {
    dispatch({ type: AUTH_ACTIONS.AUTH_CLEAR_ERROR })
  }, [])

  const value = useMemo(() => ({
    ...state,
    login,
    logout,
    restoreSession,
    clearAuthError,
  }), [state, login, logout, restoreSession, clearAuthError])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
