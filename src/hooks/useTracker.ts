import { useCallback, useState } from 'react'

import type { TrackerEntry } from '../types'
import { readTrackerEntries, writeTrackerEntries } from '../lib/trackerStorage'

export interface UseTrackerResult {
  /** Every stored entry, in insertion order (newest first). */
  entries: TrackerEntry[]
  addEntry: (entry: TrackerEntry) => void
  deleteEntry: (id: string) => void
}

/**
 * Owns the tracker list and keeps `localStorage` in sync.
 *
 * Components stay free of storage concerns: they call `addEntry`/`deleteEntry`
 * and read `entries`.
 */
export function useTracker(): UseTrackerResult {
  const [entries, setEntries] = useState<TrackerEntry[]>(() => readTrackerEntries())

  const mutate = useCallback((updater: (previous: TrackerEntry[]) => TrackerEntry[]) => {
    setEntries((previous) => {
      const next = updater(previous)
      writeTrackerEntries(next)
      return next
    })
  }, [])

  const addEntry = useCallback(
    (entry: TrackerEntry) => {
      mutate((previous) => [entry, ...previous])
    },
    [mutate],
  )

  const deleteEntry = useCallback(
    (id: string) => {
      mutate((previous) => previous.filter((entry) => entry.id !== id))
    },
    [mutate],
  )

  return { entries, addEntry, deleteEntry }
}
