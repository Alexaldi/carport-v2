# Carport Auth State Design

## Scope

Refactor only the frontend mock-auth boundary. Existing pages, booking state, dashboard queries, tracking, settings, and visual design remain unchanged.

## State ownership

`AuthContext` contains only `user`, `isAuthenticated`, `isInitializing`, and `authError`. A pure `authReducer` handles `AUTH_INITIALIZE`, `AUTH_SUCCESS`, `AUTH_FAILURE`, `AUTH_LOGOUT`, and `AUTH_CLEAR_ERROR`. Form values and navigation remain local UI state; booking-related server state remains in TanStack Query.

## Auth boundary

UI code calls `login`, `logout`, and `restoreSession` from `useAuth`. `AuthProvider` delegates persistence through `authApi`, which delegates to `mockAuthService` until the Go endpoints exist. Only `mockAuthService` reads or writes the mock auth localStorage key, and the stored value contains only the demo user's name and email.

## Route and query behavior

`ProtectedRoute` renders a loading state until session restoration finishes, preventing a temporary redirect to login. An unauthenticated visitor is redirected with the requested location preserved. Logout clears only consistent admin query roots and keeps public tracking, bookings in mock storage, and the booking receipt in sessionStorage.

## Go preparation

Axios uses `VITE_API_BASE_URL`, credentials cookies, and a ten-second timeout. No token storage, refresh flow, or interceptor is implemented. Replacing the three functions inside `authApi` is the intended integration point.

## Verification

Node's built-in test runner covers reducer success/logout and mock session restoration plus successful and failed login. Final checks run the complete test script, ESLint, and the Vite production build.

