import { Navigate, Route, Routes } from 'react-router-dom'
import ProtectedRoute from '../auth/ProtectedRoute.jsx'
import AdminLayout from '../layouts/AdminLayout.jsx'
import PublicLayout from '../layouts/PublicLayout.jsx'
import AdminBookingDetailPage from '../pages/admin/AdminBookingDetailPage.jsx'
import AdminDashboardPage from '../pages/admin/AdminDashboardPage.jsx'
import AdminLoginPage from '../pages/admin/AdminLoginPage.jsx'
import AdminSettingsPage from '../pages/admin/AdminSettingsPage.jsx'
import BookingPage from '../pages/public/BookingPage.jsx'
import BookingSuccessPage from '../pages/public/BookingSuccessPage.jsx'
import HomePage from '../pages/public/HomePage.jsx'
import NotFoundPage from '../pages/public/NotFoundPage.jsx'
import TrackingDetailPage from '../pages/public/TrackingDetailPage.jsx'
import TrackingSearchPage from '../pages/public/TrackingSearchPage.jsx'

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route index element={<HomePage />} />
        <Route path="booking" element={<BookingPage />} />
        <Route path="booking/success" element={<BookingSuccessPage />} />
        <Route path="tracking" element={<TrackingSearchPage />} />
        <Route path="tracking/:trackingToken" element={<TrackingDetailPage />} />
      </Route>

      <Route path="admin/login" element={<AdminLoginPage />} />
      <Route element={<ProtectedRoute />}>
        <Route path="admin" element={<AdminLayout />}>
          <Route index element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard" element={<AdminDashboardPage />} />
          <Route path="bookings/:id" element={<AdminBookingDetailPage />} />
          <Route path="settings" element={<AdminSettingsPage />} />
        </Route>
      </Route>

      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  )
}
