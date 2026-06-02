import {
  Availability,
  BookingForm,
  Field,
  Hint,
  Panel,
  SlotGrid,
  SportToggle,
  SubmitButton,
  SuggestionList,
} from './BookingPanel.styles'

export function BookingPanel({
  account,
  booking,
  minDate,
  plans,
  sports,
  timeSlots,
  unavailable,
  suggestions,
  slotAvailability,
  notice,
  onChange,
  onSubmit,
  onTimeSelect,
}) {
  return (
    <Panel id="booking">
      <div>
        <span>Booking</span>
        <h2>Pick your sport, plan, date, and time</h2>
        <p>
          The system checks confirmed bookings before your request goes to admin confirmation.
        </p>
      </div>

      <BookingForm onSubmit={onSubmit}>
        <SportToggle aria-label="Sport selection">
          {sports.map((sport) => (
            <button
              key={sport.id}
              type="button"
              className={booking.sport === sport.id ? 'active' : ''}
              onClick={() => onChange({ target: { name: 'sport', value: sport.id } })}
            >
              {sport.label}
            </button>
          ))}
        </SportToggle>

        <Field>
          <label htmlFor="planId">Plan</label>
          <select id="planId" name="planId" value={booking.planId} onChange={onChange}>
            {plans.map((plan) => (
              <option key={plan.id} value={plan.id}>
                {plan.title} - {plan.price}
              </option>
            ))}
          </select>
        </Field>

        <Field>
          <label htmlFor="date">Date</label>
          <input
            id="date"
            name="date"
            type="date"
            min={minDate}
            value={booking.date}
            onChange={onChange}
          />
        </Field>

        <div>
          <Hint>Available time slots</Hint>
          <SlotGrid>
            {timeSlots.map((slot) => (
              <button
                key={slot}
                type="button"
                className={[
                  booking.time === slot ? 'active' : '',
                  slotAvailability?.[slot] ? 'unavailable' : '',
                ]
                  .filter(Boolean)
                  .join(' ')}
                onClick={() => onTimeSelect(slot)}
                aria-label={`${slot}${slotAvailability?.[slot] ? ' unavailable' : ' available'}`}
              >
                {slot}
              </button>
            ))}
          </SlotGrid>
        </div>

        <Availability $unavailable={unavailable}>
          {unavailable
            ? "This slot isn't available. Please choose another suggested time."
            : 'This slot is open for a booking request.'}
        </Availability>

        {unavailable && (
          <SuggestionList>
            {suggestions.length > 0 ? (
              suggestions.map((slot) => (
                <button key={slot} type="button" onClick={() => onTimeSelect(slot)}>
                  Try {slot}
                </button>
              ))
            ) : (
              <span>No same-day alternatives are free. Please choose another date.</span>
            )}
          </SuggestionList>
        )}

        {notice && <Availability $unavailable={notice.type === 'error'}>{notice.message}</Availability>}

        <SubmitButton type="submit" disabled={unavailable}>
          {account ? 'Send booking request' : 'Login to book this slot'}
        </SubmitButton>
      </BookingForm>
    </Panel>
  )
}
