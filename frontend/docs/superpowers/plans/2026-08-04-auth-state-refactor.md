# Carport Auth State Refactor Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Separate mock authentication into an explicit React Context and reducer architecture that can later use the Go API.

**Architecture:** A pure reducer owns the four auth state fields. AuthProvider calls a thin auth API, guards admin routes through context, and removes only admin query roots on logout.

**Tech Stack:** React 19 JavaScript, React Context, useReducer, TanStack Query, Axios, Node test runner.

## Global Constraints

- Change only files under `frontend`.
- Do not modify UI/CSS except an existing loading or error presentation.
- Do not commit or push.
- Do not store passwords, fake access tokens, or fake refresh tokens.
- Keep bookings, dashboard, settings, tracking, filters, and dialogs out of AuthContext.
- Do not add dependencies.

---

### Task 1: Reducer and mock auth contracts

**Files:**
- Create: `frontend/src/auth/authReducer.test.js`
- Create: `frontend/src/mocks/mockAuthService.test.js`
- Create: `frontend/src/auth/authReducer.js`
- Create: `frontend/src/mocks/mockAuthService.js`
- Create: `frontend/src/api/authApi.js`
- Modify: `frontend/package.json`
- Modify: `frontend/src/mocks/mockBookingService.js`
- Modify: `frontend/src/api/adminApi.js`

**Interfaces:**
- Produces `authReducer(state, action)` and `mockAuthService.login/getCurrentUser/logout`.
- Produces `authApi.login/getCurrentUser/logout` as the only UI-facing auth adapter.

- [ ] Write tests asserting that `AUTH_SUCCESS` stores the user, `AUTH_LOGOUT` resets auth, a stored user is restored, correct credentials succeed without storing a password, and incorrect credentials reject.
- [ ] Run the focused tests and confirm they fail before the auth modules exist.
- [ ] Implement the pure reducer and mock service with one auth-only localStorage key.
- [ ] Remove auth methods and session storage from the booking mock and admin API.
- [ ] Update the test command to run queue and auth tests, then confirm all tests pass.

### Task 2: Context, provider, hook, route guard, and UI migration

**Files:**
- Create: `frontend/src/auth/AuthContext.jsx`
- Create: `frontend/src/auth/useAuth.js`
- Create: `frontend/src/auth/ProtectedRoute.jsx`
- Modify: `frontend/src/main.jsx`
- Modify: `frontend/src/routes/AppRoutes.jsx`
- Modify: `frontend/src/pages/admin/AdminLoginPage.jsx`
- Modify: `frontend/src/layouts/AdminLayout.jsx`
- Modify: `frontend/src/hooks/useBookings.js`

**Interfaces:**
- `useAuth()` returns the four auth state fields plus `login`, `logout`, `restoreSession`, and `clearAuthError`.
- `ProtectedRoute` consumes context and renders `<Outlet />`, a loading state, or a login redirect.

- [ ] Add consistent `admin-dashboard`, `admin-bookings`, and `workshop-settings` query roots.
- [ ] Implement AuthProvider restore/login/logout effects and remove only those roots on logout.
- [ ] Wrap the application with AuthProvider inside QueryClientProvider.
- [ ] Replace direct admin API/session calls in route, login, and layout with `useAuth`.

### Task 3: Go contract and final verification

**Files:**
- Modify: `frontend/src/api/httpClient.js`
- Create: `frontend/docs/AUTH_GO_INTEGRATION.md`

**Interfaces:**
- Axios sends cookies with a ten-second timeout and no token interceptor.
- Documentation defines `POST /api/auth/login`, `GET /api/auth/me`, and `POST /api/auth/logout`.

- [ ] Add `withCredentials: true` and `timeout: 10000` to the Axios client.
- [ ] Document cookie-based restore and the unimplemented access/refresh-token plan.
- [ ] Run `npm test`, `npm run lint`, and `npm run build`; fix every failure.
- [ ] Confirm Git reports no changes outside `frontend` and no UI reads auth localStorage.

