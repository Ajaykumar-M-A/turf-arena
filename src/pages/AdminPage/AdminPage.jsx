import { AdminLogin } from '../../components/AdminLogin/AdminLogin'
import { AdminPanel } from '../../components/AdminPanel/AdminPanel'
import {
  AdminHero,
  AdminShell,
  EntryCard,
  EntryGrid,
  LogoutButton,
  Notice,
  SectionTitle,
} from './AdminPage.styles'

export function AdminPage({
  adminCredentials,
  adminError,
  adminLoggedIn,
  bookings,
  notice,
  tournamentRegistrations,
  onAdminChange,
  onAdminLogin,
  onAdminLogout,
  onConfirm,
  onCancel,
}) {
  return (
    <AdminShell>
      <AdminHero>
        <div>
          <span>Admin route</span>
          <h1>Manage turf bookings</h1>
          <p>Review pending team requests, confirm slots, and view tournament advance entries.</p>
        </div>

        {adminLoggedIn && (
          <LogoutButton type="button" onClick={onAdminLogout}>
            Logout
          </LogoutButton>
        )}
      </AdminHero>

      {!adminLoggedIn ? (
        <AdminLogin
          credentials={adminCredentials}
          error={adminError}
          onChange={onAdminChange}
          onSubmit={onAdminLogin}
        />
      ) : (
        <>
          {notice && <Notice $error={notice.type === 'error'}>{notice.message}</Notice>}

          <AdminPanel bookings={bookings} onConfirm={onConfirm} onCancel={onCancel} />

          <SectionTitle>
            <span>Tournament entries</span>
            <h2>Advance payments received</h2>
          </SectionTitle>

          <EntryGrid>
            {tournamentRegistrations.length > 0 ? (
              tournamentRegistrations.map((entry) => (
                <EntryCard key={entry.id}>
                  <strong>{entry.teamName}</strong>
                  <p>{entry.tournamentTitle}</p>
                  <small>
                    {entry.advance} advance paid | {entry.email} | {entry.phone}
                  </small>
                </EntryCard>
              ))
            ) : (
              <EntryCard>
                <strong>No tournament entries yet.</strong>
                <p>Teams that pay an advance from the tournament section will appear here.</p>
              </EntryCard>
            )}
          </EntryGrid>
        </>
      )}
    </AdminShell>
  )
}
