import { useState } from 'react'
import AdminBookingCard from '../../components/booking/AdminBookingCard.jsx'
import { EmptyState, ErrorState, LoadingState } from '../../components/common/AsyncState.jsx'
import { DASHBOARD_GROUPS } from '../../constants/bookingStatuses.js'
import { useDashboard } from '../../hooks/useBookings.js'
import { toDateInputValue } from '../../utils/dateFormatter.js'

export default function AdminDashboardPage() {
  const [filters, setFilters] = useState({ date: toDateInputValue(), search: '' })
  const dashboard = useDashboard(filters)

  function handleFilter(event) {
    const { name, value } = event.target
    setFilters((current) => ({ ...current, [name]: value }))
  }

  return (
    <div className="stack-lg">
      <div className="admin-page-heading"><div><span className="eyebrow">Dashboard</span><h1>Booking dan antrean</h1><p>Pantau kendaraan berdasarkan status operasional hari ini.</p></div></div>

      {dashboard.isLoading && <LoadingState message="Memuat antrean bengkel…" />}
      {dashboard.isError && <ErrorState error={dashboard.error} onRetry={dashboard.refetch} />}
      {dashboard.data && (
        <>
          <section className="capacity-grid" aria-label="Ringkasan kapasitas">
            <div><span>Sedang dikerjakan</span><strong>{dashboard.data.capacity.active}</strong></div>
            <div><span>Kapasitas maksimum</span><strong>{dashboard.data.capacity.maximum}</strong></div>
            <div className="capacity-available"><span>Slot tersedia</span><strong>{dashboard.data.capacity.available}</strong></div>
          </section>

          <section className="filter-bar" aria-label="Filter booking">
            <div className="field-group"><label htmlFor="dashboardDate">Tanggal booking</label><input id="dashboardDate" name="date" type="date" value={filters.date} onChange={handleFilter} /></div>
            <div className="field-group filter-search"><label htmlFor="dashboardSearch">Cari pelanggan atau plat nomor</label><input id="dashboardSearch" name="search" type="search" placeholder="Contoh: Budi atau D 1234 ABC" value={filters.search} onChange={handleFilter} /></div>
            <button className="button button-secondary clear-filter" type="button" onClick={() => setFilters({ date: '', search: '' })}>Tampilkan Semua</button>
          </section>

          <div className="booking-groups">
            {DASHBOARD_GROUPS.map((group) => {
              const items = dashboard.data.bookings.filter(({ status }) => status === group.status)
              return (
                <section className="booking-group" key={group.status}>
                  <div className="group-heading"><h2>{group.title}</h2><span>{items.length} kendaraan</span></div>
                  {items.length ? <div className="booking-card-grid">{items.map((booking) => <AdminBookingCard key={booking.id} booking={booking} />)}</div> : <EmptyState title={`Tidak ada kendaraan ${group.title.toLowerCase()}`} message="Data akan muncul di bagian ini saat tersedia." />}
                </section>
              )
            })}
          </div>
        </>
      )}
    </div>
  )
}
