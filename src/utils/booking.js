export function toDateValue(date = new Date()) {
  const timezoneOffset = date.getTimezoneOffset() * 60000
  return new Date(date.getTime() - timezoneOffset).toISOString().slice(0, 10)
}

export function getReadableDate(dateValue) {
  return new Intl.DateTimeFormat('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(new Date(`${dateValue}T00:00:00`))
}

export function getWeekday(dateValue) {
  return new Date(`${dateValue}T00:00:00`).getDay()
}

function getDayDifference(startDate, candidateDate) {
  const start = new Date(`${startDate}T00:00:00`)
  const candidate = new Date(`${candidateDate}T00:00:00`)
  return Math.round((candidate - start) / 86400000)
}

export function isSlotUnavailable({ bookings, date, time, sport }) {
  return bookings.some((booking) => {
    if (booking.status !== 'confirmed') return false
    if (booking.sport !== sport || booking.time !== time) return false

    const sameDate = booking.date === date
    const sameWeekday = getWeekday(booking.date) === getWeekday(date)
    const daysFromStart = getDayDifference(booking.date, date)
    const insideMonthlyPlan =
      booking.planId === 'monthly' && sameWeekday && daysFromStart >= 0 && daysFromStart <= 31
    const insideYearlyPlan =
      booking.planId === 'yearly' && sameWeekday && daysFromStart >= 0 && daysFromStart <= 365

    return sameDate || insideMonthlyPlan || insideYearlyPlan
  })
}

export function suggestAvailableSlots({ bookings, date, sport, timeSlots, preferredTime }) {
  const preferredIndex = timeSlots.indexOf(preferredTime)
  const orderedSlots = [
    ...timeSlots.slice(Math.max(preferredIndex + 1, 0)),
    ...timeSlots.slice(0, Math.max(preferredIndex + 1, 0)),
  ]

  return orderedSlots
    .filter(
      (time) =>
        !isSlotUnavailable({
          bookings,
          date,
          time,
          sport,
        }),
    )
    .slice(0, 3)
}
