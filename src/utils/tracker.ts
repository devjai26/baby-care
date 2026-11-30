import type { SleepEntry, TrackerEntry } from '../types'

/**
 * Tracker maths and formatting.
 *
 * Everything here is pure so the day summaries and duration rules can be
 * reasoned about (and tested) without touching the DOM or storage.
 */

const MINUTE_MS = 60_000
const MAX_SLEEP_MINUTES = 24 * 60

export function startOfDay(date: Date): Date {
  const next = new Date(date)
  next.setHours(0, 0, 0, 0)
  return next
}

export function addDays(date: Date, days: number): Date {
  const next = new Date(date)
  next.setDate(next.getDate() + days)
  return next
}

/** Local `YYYY-MM-DD` key, used to bucket entries by calendar day. */
export function toDayKey(date: Date): string {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')

  return `${year}-${month}-${day}`
}

export function isSameDay(a: Date, b: Date): boolean {
  return toDayKey(a) === toDayKey(b)
}

/** `2h 35m`, `45m`, `3h` — never a bare minute count. */
export function formatDuration(totalMinutes: number): string {
  const safe = Math.max(0, Math.round(totalMinutes))
  const hours = Math.floor(safe / 60)
  const minutes = safe % 60

  if (hours <= 0) return `${minutes}m`
  if (minutes === 0) return `${hours}h`

  return `${hours}h ${minutes}m`
}

function clampSleepMinutes(minutes: number): number {
  if (!Number.isFinite(minutes) || minutes <= 0) return 0

  return Math.min(minutes, MAX_SLEEP_MINUTES)
}

/** Total length of a sleep session. */
export function sleepMinutes(entry: SleepEntry): number {
  const start = new Date(entry.at).getTime()
  const end = new Date(entry.endedAt).getTime()

  if (!Number.isFinite(start) || !Number.isFinite(end)) return 0

  return clampSleepMinutes((end - start) / MINUTE_MS)
}

/** Minutes of a sleep session that fall inside a given window. */
function overlapMinutes(startMs: number, endMs: number, fromMs: number, toMs: number): number {
  if (!Number.isFinite(startMs) || !Number.isFinite(endMs)) return 0

  const from = Math.max(startMs, fromMs)
  const to = Math.min(endMs, toMs)

  if (to <= from) return 0

  return clampSleepMinutes((to - from) / MINUTE_MS)
}

export interface DaySummary {
  feedingCount: number
  diaperCount: number
  sleepMinutes: number
}

/**
 * Daily totals for a single day.
 *
 * Sleep is measured by how much of each session falls inside the day, so a
 * night feed that crosses midnight is split correctly between the two days.
 */
export function summarizeDay(entries: TrackerEntry[], day: Date): DaySummary {
  const dayStart = startOfDay(day).getTime()
  const dayEnd = addDays(startOfDay(day), 1).getTime()

  let feedingCount = 0
  let diaperCount = 0
  let sleepTotal = 0

  for (const entry of entries) {
    if (entry.type === 'sleep') {
      sleepTotal += overlapMinutes(
        new Date(entry.at).getTime(),
        new Date(entry.endedAt).getTime(),
        dayStart,
        dayEnd,
      )
      continue
    }

    const at = new Date(entry.at).getTime()
    if (!Number.isFinite(at) || at < dayStart || at >= dayEnd) continue

    if (entry.type === 'feeding') feedingCount += 1
    else diaperCount += 1
  }

  return { feedingCount, diaperCount, sleepMinutes: sleepTotal }
}

/** Entries belonging to a day, newest first. Sleep counts if it overlaps the day. */
export function entriesForDay(entries: TrackerEntry[], day: Date): TrackerEntry[] {
  const dayStart = startOfDay(day).getTime()
  const dayEnd = addDays(startOfDay(day), 1).getTime()

  return entries
    .filter((entry) => {
      if (entry.type === 'sleep') {
        const start = new Date(entry.at).getTime()
        const end = new Date(entry.endedAt).getTime()
        return Number.isFinite(start) && Number.isFinite(end) && end > dayStart && start < dayEnd
      }

      const at = new Date(entry.at).getTime()
      return Number.isFinite(at) && at >= dayStart && at < dayEnd
    })
    .sort((a, b) => new Date(b.at).getTime() - new Date(a.at).getTime())
}

/** `<input type="datetime-local">` value for a Date, in local time. */
export function toDatetimeLocalValue(date: Date): string {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  const hours = String(date.getHours()).padStart(2, '0')
  const minutes = String(date.getMinutes()).padStart(2, '0')

  return `${year}-${month}-${day}T${hours}:${minutes}`
}

export function fromDatetimeLocalValue(value: string): Date | null {
  if (!value) return null

  const parsed = new Date(value)
  if (Number.isNaN(parsed.getTime())) return null

  return parsed
}

export interface SleepValidation {
  ok: boolean
  minutes: number
  message?: string
}

/** Guards against reversed or impossibly long sleep windows. */
export function validateSleepDates(start: Date | null, end: Date | null): SleepValidation {
  if (!start || !end) {
    return { ok: false, minutes: 0, message: 'Add both a start and end time.' }
  }

  const minutes = (end.getTime() - start.getTime()) / MINUTE_MS

  if (!Number.isFinite(minutes) || minutes <= 0) {
    return { ok: false, minutes: 0, message: 'End time must be after the start time.' }
  }

  if (minutes > MAX_SLEEP_MINUTES) {
    return { ok: false, minutes: 0, message: 'That is longer than 24 hours — please check the times.' }
  }

  return { ok: true, minutes }
}
