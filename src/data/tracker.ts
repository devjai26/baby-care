import { Droplets, Milk, Moon } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

import type { DiaperKind, FeedingKind, Tone, TrackerActivityType } from '../types'

/** Presentation metadata for the three loggable activities. */
export interface TrackerActivityMeta {
  key: TrackerActivityType
  label: string
  /** Short helper shown on the quick-add tiles. */
  hint: string
  icon: LucideIcon
  tone: Tone
}

export const TRACKER_ACTIVITIES: TrackerActivityMeta[] = [
  {
    key: 'feeding',
    label: 'Feeding',
    hint: 'Breast, bottle or formula',
    icon: Milk,
    tone: 'sage',
  },
  {
    key: 'diaper',
    label: 'Diaper',
    hint: 'Wet, dirty or both',
    icon: Droplets,
    tone: 'sky',
  },
  {
    key: 'sleep',
    label: 'Sleep',
    hint: 'Start and end time',
    icon: Moon,
    tone: 'lavender',
  },
]

export function getActivityMeta(type: TrackerActivityType): TrackerActivityMeta {
  const meta = TRACKER_ACTIVITIES.find((entry) => entry.key === type)

  if (!meta) {
    throw new Error(`Unknown activity type: ${type}`)
  }

  return meta
}

export interface KindOption<T extends string> {
  value: T
  label: string
}

export const FEEDING_KIND_LABELS: Record<FeedingKind, string> = {
  breastfeeding: 'Breastfeeding',
  bottle: 'Bottle',
  formula: 'Formula',
  other: 'Other',
}

export const DIAPER_KIND_LABELS: Record<DiaperKind, string> = {
  wet: 'Wet',
  dirty: 'Dirty',
  both: 'Both',
}

const FEEDING_KINDS: FeedingKind[] = ['breastfeeding', 'bottle', 'formula', 'other']
const DIAPER_KINDS: DiaperKind[] = ['wet', 'dirty', 'both']

export const FEEDING_KIND_OPTIONS: KindOption<FeedingKind>[] = FEEDING_KINDS.map((value) => ({
  value,
  label: FEEDING_KIND_LABELS[value],
}))

export const DIAPER_KIND_OPTIONS: KindOption<DiaperKind>[] = DIAPER_KINDS.map((value) => ({
  value,
  label: DIAPER_KIND_LABELS[value],
}))
