export function LoadingState({ message = 'Memuat data…' }) {
  return <div className="state-message" role="status"><span className="spinner" />{message}</div>
}

export function ErrorState({ error, onRetry }) {
  return (
    <div className="state-message state-error" role="alert">
      <strong>Data belum dapat ditampilkan.</strong>
      <span>{error?.message || 'Terjadi kesalahan. Silakan coba lagi.'}</span>
      {onRetry && <button className="button button-secondary" type="button" onClick={onRetry}>Coba Lagi</button>}
    </div>
  )
}

export function EmptyState({ title = 'Belum ada data', message }) {
  return <div className="empty-state"><strong>{title}</strong>{message && <span>{message}</span>}</div>
}
