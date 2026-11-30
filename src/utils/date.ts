export function getGreeting(date: Date = new Date()): string {
  const hour = date.getHours()

  if (hour < 12) return 'Good morning'
  if (hour < 17) return 'Good afternoon'

  return 'Good evening'
}

export function formatLongDate(date: Date = new Date()): string {
  return new Intl.DateTimeFormat('en-IN', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  }).format(date)
}

export function formatShortDate(date: Date): string {
  return new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'long' }).format(date)
}

export function getBirthDate(ageInDays: number, from: Date = new Date()): Date {
  const birthDate = new Date(from)
  birthDate.setDate(birthDate.getDate() - ageInDays)

  return birthDate
}

export function formatClockTime(iso: string): string {
  return new Intl.DateTimeFormat('en-IN', { hour: 'numeric', minute: '2-digit' }).format(
    new Date(iso),
  )
}

export function formatBabyAge(ageInDays: number): string {
  if (ageInDays < 1) return 'newborn'
  if (ageInDays === 1) return '1 day old'
  if (ageInDays < 60) return `${ageInDays} days old`

  const weeks = Math.floor(ageInDays / 7)

  return `${weeks} weeks old`
}
