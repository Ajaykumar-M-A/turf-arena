import { BookingPanel } from '../../components/BookingPanel/BookingPanel'
import { FacilityGrid } from '../../components/FacilityGrid/FacilityGrid'
import { Hero } from '../../components/Hero/Hero'
import { PlanCard } from '../../components/PlanCard/PlanCard'
import { TournamentList } from '../../components/TournamentList/TournamentList'
import {
  closedTournaments,
  facilities,
  imageSet,
  plans,
  sports,
  timeSlots,
  tournaments,
} from '../../data/siteData'
import {
  BookingWrap,
  Main,
  PlanGrid,
  Section,
  SectionHeader,
  SplitBand,
} from './HomePage.styles'

export function HomePage({
  account,
  booking,
  minDate,
  slotAvailability,
  unavailable,
  suggestions,
  notice,
  tournamentNotice,
  tournamentRegistrations,
  onBookingChange,
  onBookingSubmit,
  onJoinTournament,
  onPlanSelect,
  onTimeSelect,
}) {
  return (
    <Main>
      <Hero backgroundImage={imageSet.hero} />

      <Section id="plans">
        <SectionHeader>
          <span>Plans</span>
          <h2>Flexible bookings for teams and regular players</h2>
          <p>
            Choose a one-time session, a full month of reserved slots, or a yearly plan for one
            weekly game at the same time.
          </p>
        </SectionHeader>

        <PlanGrid>
          {plans.map((plan) => (
            <PlanCard
              key={plan.id}
              plan={plan}
              isSelected={booking.planId === plan.id}
              onSelect={onPlanSelect}
            />
          ))}
        </PlanGrid>
      </Section>

      <SplitBand>
        <BookingWrap>
          <BookingPanel
            account={account}
            booking={booking}
            minDate={minDate}
            plans={plans}
            sports={sports}
            timeSlots={timeSlots}
            unavailable={unavailable}
            suggestions={suggestions}
            slotAvailability={slotAvailability}
            notice={notice}
            onChange={onBookingChange}
            onSubmit={onBookingSubmit}
            onTimeSelect={onTimeSelect}
          />
        </BookingWrap>
      </SplitBand>

      <FacilityGrid facilities={facilities} image={imageSet.lights} />
      <TournamentList
        account={account}
        closedTournaments={closedTournaments}
        registrations={tournamentRegistrations}
        tournamentNotice={tournamentNotice}
        tournaments={tournaments}
        onJoinTournament={onJoinTournament}
      />
    </Main>
  )
}
