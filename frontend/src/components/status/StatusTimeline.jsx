import { formatDateTime } from '../../utils/dateFormatter.js'
import { getStatusMeta } from '../../utils/statusFormatter.js'

export default function StatusTimeline({ timeline }) {
  return (
    <ol className="status-timeline">
      {timeline.map((entry, index) => (
        <li key={`${entry.status}-${entry.at}-${index}`}>
          <span className="timeline-marker" aria-hidden="true" />
          <div>
            <strong>{getStatusMeta(entry.status).label}</strong>
            <time dateTime={entry.at}>{formatDateTime(entry.at)} WIB</time>
          </div>
        </li>
      ))}
    </ol>
  )
}
