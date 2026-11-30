import type {
  DiaperEntry,
  DiaperKind,
  FeedingEntry,
  FeedingKind,
  SleepEntry,
  TrackerEntry,
} from '../types'

/**
 * Tracker persistence.
 *
 * The single place that touches `localStorage`. Everything read back is
 * re-validated: a corrupted or hand-edited store degrades to "no entries"
 * rather than crashing the page.
 */

export const TRACKER_STORAGE_KEY = 'nurturely.tracker.v1'

const FEEDING_KINDS: FeedingKind[] = ['breastfeeding', 'bottle', 'formula', 'other']
const DIAPER_KINDS: DiaperKind[] = ['wet', 'dirty', 'both']
const MAX_SLEEP_MINUTES = 24 * 60
const MINUTE_MS = 60_000

/** Fields every entry shares — validated once before the per-type parsing. */
type Base = Pick<TrackerEntry, 'id' | 'at' | 'notes'>

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function readIso(value: unknown): string | null {
  if (typeof value !== 'string' || value.length === 0) return null

  return Number.isNaN(new Date(value).getTime()) ? null : value
}

function readId(value: unknown): string | null {
  return typeof value === 'string' && value.length > 0 ? value : null
}

function readNotes(value: unknown): string | undefined | null {
  if (value === undefined) return undefined

  return typeof value === 'string' ? value : null
}

function readPositiveNumber(value: unknown): number | undefined | null {
  if (value === undefined) return undefined

  return typeof value === 'number' && Number.isFinite(value) && value > 0 ? value : null
}

function readFeedingKind(value: unknown): FeedingKind | null {
  return typeof value === 'string' && (FEEDING_KINDS as string[]).includes(value)
    ? (value as FeedingKind)
    : null
}

function readDiaperKind(value: unknown): DiaperKind | null {
  return typeof value === 'string' && (DIAPER_KINDS as string[]).includes(value)
    ? (value as DiaperKind)
    : null
}

function parseFeeding(base: Base, raw: Record<string, unknown>): FeedingEntry | null {
  const feedingKind = readFeedingKind(raw.feedingKind)
  const amountMl = readPositiveNumber(raw.amountMl)
  const durationMin = readPositiveNumber(raw.durationMin)

  if (!feedingKind || amountMl === null || durationMin === null) return null

  return { ...base, type: 'feeding', feedingKind, amountMl, durationMin }
}

function parseDiaper(base: Base, raw: Record<string, unknown>): DiaperEntry | null {
  const diaperKind = readDiaperKind(raw.diaperKind)

  if (!diaperKind) return null

  return { ...base, type: 'diaper', diaperKind }
}

function parseSleep(base: Base, raw: Record<string, unknown>): SleepEntry | null {
  const endedAt = readIso(raw.endedAt)

  if (!endedAt) return null

  const minutes = (new Date(endedAt).getTime() - new Date(base.at).getTime()) / MINUTE_MS
  if (!Number.isFinite(minutes) || minutes <= 0 || minutes > MAX_SLEEP_MINUTES) return null

  return { ...base, type: 'sleep', endedAt }
}

function parseEntry(raw: unknown): TrackerEntry | null {
  if (!isRecord(raw)) return null

  const id = readId(raw.id)
  const at = readIso(raw.at)
  const notes = readNotes(raw.notes)

  if (!id || !at || notes === null) return null

  const base: Base = { id, at, notes }

  switch (raw.type) {
    case 'feeding':
      return parseFeeding(base, raw)
    case 'diaper':
      return parseDiaper(base, raw)
    case 'sleep':
      return parseSleep(base, raw)
    default:
      return null
  }
}

/** Reads and sanitises every stored entry. Never throws. */
export function readTrackerEntries(): TrackerEntry[] {
  try {
    const raw = window.localStorage.getItem(TRACKER_STORAGE_KEY)
    if (!raw) return []

    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []

    return parsed
      .map(parseEntry)
      .filter((entry): entry is TrackerEntry => entry !== null)
  } catch {
    return []
  }
}

/** Persists entries. Storage failures (private mode, quota) are ignored. */
export function writeTrackerEntries(entries: TrackerEntry[]): void {
  try {
    window.localStorage.setItem(TRACKER_STORAGE_KEY, JSON.stringify(entries))
  } catch {
    // Nothing recoverable here — the in-memory list stays usable for the session.
  }
}

export function createEntryId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID()
  }

  return `t-${Date.now()}-${Math.random().toString(16).slice(2, 10)}`
}
