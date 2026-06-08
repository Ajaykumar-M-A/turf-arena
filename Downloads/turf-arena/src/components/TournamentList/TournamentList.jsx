import {
  ClosedGrid,
  ClosedSection,
  EntryButton,
  MetaRow,
  SectionHeader,
  TournamentCard,
  TournamentGrid,
  TournamentImage,
  TournamentNotice,
  Wrap,
} from './TournamentList.styles'

export function TournamentList({
  account,
  closedTournaments,
  registrations,
  tournamentNotice,
  tournaments,
  onJoinTournament,
}) {
  function isRegistered(tournamentId) {
    return registrations.some(
      (registration) => registration.tournamentId === tournamentId && registration.email === account?.email,
    )
  }

  return (
    <Wrap id="tournaments">
      <SectionHeader>
        <span>Tournaments</span>
        <h2>Upcoming turf events</h2>
        <p>List your team by paying an advance amount for football leagues and cricket nights.</p>
      </SectionHeader>

      {tournamentNotice && (
        <TournamentNotice $error={tournamentNotice.type === 'error'}>
          {tournamentNotice.message}
        </TournamentNotice>
      )}

      <TournamentGrid>
        {tournaments.map((tournament) => (
          <TournamentCard key={tournament.id}>
            <TournamentImage $image={tournament.image} aria-hidden="true" />
            <div>
              <h3>{tournament.title}</h3>
              <p>
                {tournament.date} | {tournament.sport}
              </p>
              <MetaRow>
                <span>{tournament.slots}</span>
                <span>{tournament.advance} advance</span>
              </MetaRow>
              <strong>{tournament.prize}</strong>
              <EntryButton
                type="button"
                disabled={isRegistered(tournament.id)}
                onClick={() => onJoinTournament(tournament.id)}
              >
                {isRegistered(tournament.id) ? 'Advance paid' : `Pay ${tournament.advance} advance`}
              </EntryButton>
            </div>
          </TournamentCard>
        ))}
      </TournamentGrid>

      <ClosedSection>
        <SectionHeader>
          <span>Closed tournaments</span>
          <h2>Recent winners</h2>
          <p>Completed events stay listed with winners, runners-up, and final results.</p>
        </SectionHeader>

        <ClosedGrid>
          {closedTournaments.map((tournament) => (
            <article key={tournament.title}>
              <small>{tournament.date}</small>
              <h3>{tournament.title}</h3>
              <p>
                Winner: <strong>{tournament.winner}</strong>
              </p>
              <span>
                Runner-up: {tournament.runnerUp} | Result: {tournament.score}
              </span>
            </article>
          ))}
        </ClosedGrid>
      </ClosedSection>
    </Wrap>
  )
}
