import { getReadableDate } from '../../utils/booking'
import {
  AdminCard,
  AdminList,
  EmptyState,
  Panel,
  Status,
  StatusRow,
} from './AdminPanel.styles'

export function AdminPanel({ bookings, onConfirm, onCancel }) {
  const hasBookings = bookings.length > 0

  return (
    <Panel id="admin">
      <div>
        <span>Admin</span>
        <h2>Booking requests and confirmations</h2>
        <p>Admins can review team details, confirm open slots, or release a request.</p>
      </div>

      {hasBookings ? (
        <AdminList>
          {bookings.map((booking) => (
            <AdminCard key={booking.id}>
              <div>
                <h3>{booking.teamName}</h3>
                <p>
                  {booking.sportLabel} at {booking.time} on {getReadableDate(booking.date)}
                </p>
                <small>
                  {booking.planTitle} | {booking.email} | {booking.phone}
                </small>
              </div>

              <StatusRow>
                <Status $status={booking.status}>{booking.status}</Status>
                <button
                  type="button"
                  disabled={booking.status === 'confirmed'}
                  onClick={() => onConfirm(booking.id)}
                >
                  Confirm
                </button>
                <button type="button" onClick={() => onCancel(booking.id)}>
                  Release
                </button>
              </StatusRow>
            </AdminCard>
          ))}
        </AdminList>
      ) : (
        <EmptyState>No booking requests yet.</EmptyState>
      )}
    </Panel>
  )
}
