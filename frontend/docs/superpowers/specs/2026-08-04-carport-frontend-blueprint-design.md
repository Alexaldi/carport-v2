# Carport V2 Frontend Blueprint Design

## Scope

Build a runnable React JavaScript prototype entirely inside `frontend`. The backend, Go files, and repository history remain untouched.

## Architecture

Pages use `bookingApi` and `adminApi` as thin adapters. For this prototype the adapters delegate to `mockBookingService`; later they can call the prepared Axios client without changing page components. TanStack Query owns asynchronous loading, error, mutation, and cache invalidation states.

The mock service owns all booking transitions, capacity decisions, queue promotion, demo authentication, settings, and localStorage persistence. Components only request actions and render their results.

## User Experience

Public routes cover landing, one-page booking with a review step, booking success, tracking lookup, and tracking detail. Admin routes cover demo login, a grouped operational dashboard, booking detail, and settings. Copy is concise Indonesian, controls are keyboard accessible, body text is at least 16px, and interactive controls are at least 44px high.

## Data Flow

New bookings start as `BOOKED`. Check-in changes a booking to `IN_PROGRESS` while capacity remains, otherwise to `QUEUED`. Moving an active vehicle to `READY_FOR_PICKUP` frees capacity and promotes the oldest queued vehicle. Pickup changes it to `DONE`. Every transition appends a timeline entry.

Initial capacity is three concurrent vehicles. Settings and bookings persist under Carport-specific localStorage keys and can be restored with Reset Data Demo.

## Validation and Errors

Booking and tracking forms validate required fields, Indonesian WhatsApp numbers, dates, vehicle years, and consent. API adapters expose rejected promises as page-level error states. Missing routes and missing records show useful recovery links.

## Verification

Pure queue behavior is checked with Node's built-in test runner so no extra test framework is added. Final verification runs the mock tests, ESLint, the Vite production build, and route/responsive smoke checks.

