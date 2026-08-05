export const AUTH_ACTIONS = Object.freeze({
  AUTH_INITIALIZE: 'AUTH_INITIALIZE',
  AUTH_SUCCESS: 'AUTH_SUCCESS',
  AUTH_FAILURE: 'AUTH_FAILURE',
  AUTH_LOGOUT: 'AUTH_LOGOUT',
  AUTH_CLEAR_ERROR: 'AUTH_CLEAR_ERROR',
})

export const authInitialState = Object.freeze({
  user: null,
  isAuthenticated: false,
  isInitializing: true,
  authError: null,
})

export function authReducer(state, action) {
  switch (action.type) {
    case AUTH_ACTIONS.AUTH_INITIALIZE:
      return { ...state, isInitializing: true, authError: null }
    case AUTH_ACTIONS.AUTH_SUCCESS:
      return {
        user: action.payload,
        isAuthenticated: Boolean(action.payload),
        isInitializing: false,
        authError: null,
      }
    case AUTH_ACTIONS.AUTH_FAILURE:
      return {
        user: null,
        isAuthenticated: false,
        isInitializing: false,
        authError: action.payload,
      }
    case AUTH_ACTIONS.AUTH_LOGOUT:
      return {
        user: null,
        isAuthenticated: false,
        isInitializing: false,
        authError: null,
      }
    case AUTH_ACTIONS.AUTH_CLEAR_ERROR:
      return { ...state, authError: null }
    default:
      return state
  }
}
