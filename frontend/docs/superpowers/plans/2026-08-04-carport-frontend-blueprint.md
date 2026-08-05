# Carport V2 Frontend Blueprint Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a responsive, accessible, runnable Carport booking and workshop queue frontend prototype.

**Architecture:** React pages call thin API adapters backed by one localStorage mock service. TanStack Query handles async state, while plain CSS variables and focused components provide the UI.

**Tech Stack:** React 19 JavaScript, Vite, React Router DOM, Axios, TanStack Query, plain CSS, Node test runner.

## Global Constraints

- Change only files under `frontend`.
- Do not commit or push.
- Do not add TypeScript, UI frameworks, state libraries, animation libraries, or fake backend servers.
- Keep mock business rules out of React components.
- Use visible labels, keyboard focus, 16px minimum body text, and 44px minimum controls.

---

### Task 1: Dependencies, constants, utilities, and queue rules

**Files:**
- Modify: `frontend/package.json`
- Create: `frontend/.env.example`
- Create: `frontend/src/constants/bookingStatuses.js`
- Create: `frontend/src/constants/routes.js`
- Create: `frontend/src/utils/dateFormatter.js`
- Create: `frontend/src/utils/statusFormatter.js`
- Create: `frontend/src/utils/validators.js`
- Test: `frontend/src/mocks/mockBookingService.test.js`
- Create: `frontend/src/mocks/queueRules.js`

**Interfaces:**
- Produces `BOOKING_STATUS`, `STATUS_META`, `ROUTES`, form validators, date formatters, `checkInBooking`, and `completeServiceAndPromote`.

- [ ] Write Node tests proving available-slot check-in, full-capacity queueing, and oldest-first promotion.
- [ ] Run `node --test src/mocks/mockBookingService.test.js` and confirm failure because queue rules do not exist.
- [ ] Implement the minimal pure queue functions and rerun until all cases pass.
- [ ] Install exactly `react-router-dom`, `axios`, and `@tanstack/react-query`.

### Task 2: Persistent mock repository and API boundary

**Files:**
- Create: `frontend/src/data/mockData.js`
- Create: `frontend/src/mocks/mockBookingService.js`
- Create: `frontend/src/api/httpClient.js`
- Create: `frontend/src/api/bookingApi.js`
- Create: `frontend/src/api/adminApi.js`
- Create: `frontend/src/hooks/useBookings.js`

**Interfaces:**
- Consumes queue rules and constants from Task 1.
- Produces asynchronous booking creation/tracking functions, admin login, booking queries and transitions, settings persistence, and reset.

- [ ] Seed realistic Bandung customers, vehicles, services, all operational status groups, and timelines.
- [ ] Persist cloned seed data, settings, and mock session with Carport-specific localStorage keys.
- [ ] Expose API adapters so pages never import the mock service.
- [ ] Add focused Query hooks and invalidation after mutations.

### Task 3: Design system, routing, layouts, and shared components

**Files:**
- Modify: `frontend/index.html`
- Modify: `frontend/src/main.jsx`
- Modify: `frontend/src/App.jsx`
- Create: `frontend/src/routes/AppRoutes.jsx`
- Create: `frontend/src/layouts/PublicLayout.jsx`
- Create: `frontend/src/layouts/AdminLayout.jsx`
- Create: `frontend/src/components/common/ConfirmDialog.jsx`
- Create: `frontend/src/components/common/AsyncState.jsx`
- Create: `frontend/src/components/status/StatusBadge.jsx`
- Create: `frontend/src/components/status/StatusTimeline.jsx`
- Create: `frontend/src/styles/tokens.css`
- Create: `frontend/src/styles/global.css`
- Create: `frontend/src/styles/utilities.css`
- Create: `frontend/src/styles/components.css`

**Interfaces:**
- Produces public/admin shells, protected admin routing, shared status display, confirmation dialog, and global responsive styles.

- [ ] Configure QueryClientProvider and BrowserRouter.
- [ ] Declare every required route plus a useful not-found page.
- [ ] Implement semantic navigation, visible focus, responsive containers, controls, forms, grids, and mobile admin navigation.

### Task 4: Public booking and tracking flows

**Files:**
- Create: `frontend/src/pages/public/HomePage.jsx`
- Create: `frontend/src/pages/public/BookingPage.jsx`
- Create: `frontend/src/pages/public/BookingSuccessPage.jsx`
- Create: `frontend/src/pages/public/TrackingSearchPage.jsx`
- Create: `frontend/src/pages/public/TrackingDetailPage.jsx`
- Create: `frontend/src/pages/public/NotFoundPage.jsx`
- Create: `frontend/src/components/booking/BookingForm.jsx`
- Create: `frontend/src/components/booking/BookingSummary.jsx`

**Interfaces:**
- Consumes booking API adapters, validators, status components, and public layout.

- [ ] Build the concise landing content, services, hours, WhatsApp contact, and three-step explanation.
- [ ] Build the validated one-page form and review-before-submit state.
- [ ] Persist a created booking and show copy/tracking actions on success.
- [ ] Build tracking lookup and privacy-limited timeline detail with loading, error, and recovery states.

### Task 5: Admin operations and final verification

**Files:**
- Create: `frontend/src/pages/admin/AdminLoginPage.jsx`
- Create: `frontend/src/pages/admin/AdminDashboardPage.jsx`
- Create: `frontend/src/pages/admin/AdminBookingDetailPage.jsx`
- Create: `frontend/src/pages/admin/AdminSettingsPage.jsx`
- Create: `frontend/src/components/booking/AdminBookingCard.jsx`
- Create: `frontend/src/components/booking/BookingAction.jsx`

**Interfaces:**
- Consumes admin adapters/hooks, layouts, confirmation dialog, and status components.

- [ ] Build mock login with visible demo credentials and protected admin routes.
- [ ] Build capacity summary, date/search filters, five status groups, queue numbers, booking details, and confirmed status actions.
- [ ] Build settings save and Reset Data Demo confirmation.
- [ ] Run `npm test`, `npm run lint`, and `npm run build`; fix every failure.
- [ ] Start Vite and smoke-check required routes plus desktop/mobile overflow before reporting.

