import { useState } from 'react'
import ConfirmDialog from '../../components/common/ConfirmDialog.jsx'
import { ErrorState, LoadingState } from '../../components/common/AsyncState.jsx'
import { useResetDemo, useSaveSettings, useSettings } from '../../hooks/useBookings.js'

function SettingsForm({ initialValues }) {
  const saveSettings = useSaveSettings()
  const resetDemo = useResetDemo()
  const [values, setValues] = useState(initialValues)
  const [message, setMessage] = useState('')
  const [resetOpen, setResetOpen] = useState(false)

  function handleChange(event) {
    const { name, value } = event.target
    setValues((current) => ({ ...current, [name]: value }))
    setMessage('')
  }

  async function handleSave(event) {
    event.preventDefault()
    try {
      await saveSettings.mutateAsync(values)
      setMessage('Pengaturan demo berhasil disimpan.')
    } catch {
      setMessage('Pengaturan belum dapat disimpan.')
    }
  }

  async function handleReset() {
    try {
      await resetDemo.mutateAsync()
      setResetOpen(false)
      setMessage('Data booking dan pengaturan demo telah direset.')
    } catch {
      setMessage('Data demo belum dapat direset.')
    }
  }

  return (
    <div className="settings-grid">
      <form className="detail-panel stack" onSubmit={handleSave}>
        <h2>Kapasitas dan jam operasional</h2>
        <div className="field-group"><label htmlFor="maxBookingsPerDay">Maksimal booking per hari</label><input id="maxBookingsPerDay" name="maxBookingsPerDay" type="number" min="1" max="100" value={values.maxBookingsPerDay} onChange={handleChange} required /></div>
        <div className="field-group"><label htmlFor="maxConcurrentVehicles">Maksimal kendaraan dikerjakan bersamaan</label><input id="maxConcurrentVehicles" name="maxConcurrentVehicles" type="number" min="1" max="20" value={values.maxConcurrentVehicles} onChange={handleChange} required /></div>
        <div className="form-grid"><div className="field-group"><label htmlFor="openTime">Jam buka</label><input id="openTime" name="openTime" type="time" value={values.openTime} onChange={handleChange} required /></div><div className="field-group"><label htmlFor="closeTime">Jam tutup</label><input id="closeTime" name="closeTime" type="time" value={values.closeTime} onChange={handleChange} required /></div></div>
        {message && <div className="notice-box" role="status">{message}</div>}
        <button className="button button-primary" type="submit" disabled={saveSettings.isPending}>{saveSettings.isPending ? 'Menyimpan…' : 'Simpan Pengaturan'}</button>
      </form>

      <section className="detail-panel danger-panel">
        <span className="eyebrow">Area data demo</span><h2>Reset Data Demo</h2><p>Mengembalikan seluruh booking dan pengaturan ke kondisi awal prototype pada perangkat ini.</p>
        <button className="button button-danger" type="button" onClick={() => setResetOpen(true)}>Reset Data Demo</button>
      </section>
      <ConfirmDialog open={resetOpen} title="Reset seluruh data demo?" confirmLabel="Ya, Reset Data" busy={resetDemo.isPending} danger onConfirm={handleReset} onCancel={() => setResetOpen(false)}><p>Perubahan status, booking baru, dan pengaturan yang tersimpan di browser akan dihapus dan diganti data awal.</p></ConfirmDialog>
    </div>
  )
}

export default function AdminSettingsPage() {
  const settings = useSettings()
  return (
    <div className="stack-lg">
      <div className="admin-page-heading"><div><span className="eyebrow">Pengaturan</span><h1>Atur kebutuhan demo</h1><p>Nilai ini hanya berlaku pada mock lokal, bukan kapasitas backend produksi.</p></div></div>
      {settings.isLoading && <LoadingState message="Memuat pengaturan…" />}
      {settings.isError && <ErrorState error={settings.error} onRetry={settings.refetch} />}
      {settings.data && <SettingsForm key={JSON.stringify(settings.data)} initialValues={settings.data} />}
    </div>
  )
}
