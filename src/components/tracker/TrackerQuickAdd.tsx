import { Plus } from 'lucide-react'

import { TRACKER_ACTIVITIES } from '../../data/tracker'
import type { TrackerActivityType } from '../../types'
import { cn } from '../ui/cn'
import { toneBadge } from '../ui/tone'

interface TrackerQuickAddProps {
  onSelect: (type: TrackerActivityType) => void
}

/** Three one-tap tiles that open the add sheet with the type pre-selected. */
export function TrackerQuickAdd({ onSelect }: TrackerQuickAddProps) {
  return (
    <div className="grid gap-3 sm:grid-cols-3">
      {TRACKER_ACTIVITIES.map((activity) => (
        <button
          key={activity.key}
          type="button"
          onClick={() => onSelect(activity.key)}
          aria-label={`Log ${activity.label.toLowerCase()}`}
          className="group flex items-center gap-3 rounded-2xl border border-line bg-surface p-4 text-left shadow-soft transition hover:border-primary/30 hover:shadow-lift"
        >
          <span
            className={cn(
              'grid h-11 w-11 shrink-0 place-items-center rounded-xl',
              toneBadge[activity.tone],
            )}
          >
            <activity.icon size={19} />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-sm font-semibold text-ink">{activity.label}</span>
            <span className="mt-0.5 block truncate text-xs text-muted">{activity.hint}</span>
          </span>
          <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-sage-soft text-primary-dark transition group-hover:bg-primary group-hover:text-white">
            <Plus size={15} />
          </span>
        </button>
      ))}
    </div>
  )
}
