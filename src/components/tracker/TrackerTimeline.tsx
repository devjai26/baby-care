import { Trash2 } from 'lucide-react'

import { DIAPER_KIND_LABELS, FEEDING_KIND_LABELS, getActivityMeta } from '../../data/tracker'
import type { TrackerEntry } from '../../types'
import { formatClockTime } from '../../utils/date'
import { formatDuration, sleepMinutes } from '../../utils/tracker'
import { cn } from '../ui/cn'
import { toneBadge } from '../ui/tone'

interface TrackerTimelineProps {
  entries: TrackerEntry[]
  onDelete: (entry: TrackerEntry) => void
}

/** One-line summary of what was logged. */
export function describeEntry(entry: TrackerEntry): string {
  if (entry.type === 'feeding') {
    const parts = [FEEDING_KIND_LABELS[entry.feedingKind]]
    if (entry.amountMl) parts.push(`${entry.amountMl} ml`)
    if (entry.durationMin) parts.push(`${entry.durationMin} min`)

    return parts.join(' · ')
  }

  if (entry.type === 'diaper') {
    return DIAPER_KIND_LABELS[entry.diaperKind]
  }

  return `${formatClockTime(entry.at)} → ${formatClockTime(entry.endedAt)} · ${formatDuration(
    sleepMinutes(entry),
  )}`
}

export function TrackerTimeline({ entries, onDelete }: TrackerTimelineProps) {
  return (
    <ol className="rounded-2xl border border-line bg-surface p-3 shadow-soft sm:p-4">
      {entries.map((entry, index) => {
        const meta = getActivityMeta(entry.type)
        const time = formatClockTime(entry.at)

        return (
          <li key={entry.id} className="flex gap-3.5">
            <div className="flex flex-col items-center">
              <span
                className={cn(
                  'grid h-9 w-9 shrink-0 place-items-center rounded-full',
                  toneBadge[meta.tone],
                )}
              >
                <meta.icon size={16} />
              </span>
              {index < entries.length - 1 ? (
                <span className="my-1 w-px flex-1 bg-line" aria-hidden="true" />
              ) : null}
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex items-start justify-between gap-2 pt-1.5">
                <div className="min-w-0">
                  <p className="text-sm font-medium text-ink">{meta.label}</p>
                  <p className="mt-0.5 text-xs text-muted">{describeEntry(entry)}</p>
                  {entry.notes ? (
                    <p className="mt-1 text-xs leading-relaxed break-words text-ink/70">
                      {entry.notes}
                    </p>
                  ) : null}
                </div>

                <div className="flex shrink-0 items-center gap-0.5">
                  <span className="text-xs tabular-nums text-muted">{time}</span>
                  <button
                    type="button"
                    onClick={() => onDelete(entry)}
                    aria-label={`Delete ${meta.label.toLowerCase()} logged at ${time}`}
                    className="grid h-8 w-8 shrink-0 place-items-center rounded-full text-muted transition hover:bg-urgent/70 hover:text-urgent-ink"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              </div>
              <div className="pb-2.5" aria-hidden="true" />
            </div>
          </li>
        )
      })}
    </ol>
  )
}
