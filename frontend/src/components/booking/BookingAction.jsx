import { useState } from 'react'
import { STATUS_ACTIONS } from '../../constants/bookingStatuses.js'
import { useTransitionBooking } from '../../hooks/useBookings.js'
import ConfirmDialog from '../common/ConfirmDialog.jsx'

export default function BookingAction({ booking }) {
  const config = STATUS_ACTIONS[booking.status]
  const transition = useTransitionBooking()
  const [open, setOpen] = useState(false)

  if (!config) return null

  async function handleConfirm() {
    try {
      await transition.mutateAsync({ id: booking.id, action: config.action })
      setOpen(false)
    } catch {
      // TanStack Query exposes the message below the action button.
    }
  }

  return (
    <>
      <button className="button button-primary booking-action-button" type="button" onClick={() => setOpen(true)}>{config.label}</button>
      {transition.isError && <span className="field-error" role="alert">{transition.error.message}</span>}
      <ConfirmDialog open={open} title={config.title} confirmLabel={config.label} busy={transition.isPending} onConfirm={handleConfirm} onCancel={() => setOpen(false)}>
        <p>{config.message}</p>
        <strong>{booking.plateNumber} · {booking.customerName}</strong>
      </ConfirmDialog>
    </>
  )
}
