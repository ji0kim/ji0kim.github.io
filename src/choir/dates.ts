// Service dates are calendar days in London, written as YYYY-MM-DD.

const londonDay = new Intl.DateTimeFormat('en-CA', {
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
  timeZone: 'Europe/London',
})

const londonWeekday = new Intl.DateTimeFormat('en-GB', {
  weekday: 'short',
  timeZone: 'Europe/London',
})

export function londonDate(now: Date) {
  return londonDay.format(now)
}

export function sundayLabel(now: Date) {
  const weekday = londonWeekday.format(now)
  if (weekday === 'Sun') return 'Today'
  if (weekday === 'Sat') return 'Tomorrow'
  return 'This Sunday'
}

/** The first service on or after today, so a Sunday stays up until it is over. */
export function comingService<T extends { date: string }>(services: T[], now: Date) {
  const today = londonDate(now)
  return services
    .filter((service) => service.date >= today)
    .sort((a, b) => a.date.localeCompare(b.date))[0]
}
