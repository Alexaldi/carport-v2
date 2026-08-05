import { getStatusMeta } from '../../utils/statusFormatter.js'

export default function StatusBadge({ status }) {
  return <span className={`status-badge status-${status.toLowerCase()}`}>{getStatusMeta(status).label}</span>
}
