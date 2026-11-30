import { RECENT_ACTIVITY } from '../../data/demo'
import { SectionHeading } from '../ui/SectionHeading'
import { cn } from '../ui/cn'
import { toneBadge } from '../ui/tone'

export function RecentActivity() {
  return (
    <section>
      <SectionHeading title="Recent activity" description="How today has gone so far." />

      <ol className="rounded-2xl border border-line bg-surface p-3 shadow-soft sm:p-4">
        {RECENT_ACTIVITY.map((entry, index) => (
          <li key={entry.key} className="flex gap-3.5">
            <div className="flex flex-col items-center">
              <span
                className={cn(
                  'grid h-9 w-9 shrink-0 place-items-center rounded-full',
                  toneBadge[entry.tone],
                )}
              >
                <entry.icon size={16} />
              </span>
              {index < RECENT_ACTIVITY.length - 1 ? (
                <span className="my-1 w-px flex-1 bg-line" aria-hidden="true" />
              ) : null}
            </div>

            <div className="min-w-0 flex-1 pb-1">
              <div className="flex items-baseline justify-between gap-3 pt-1.5">
                <p className="truncate text-sm font-medium text-ink">{entry.title}</p>
                <span className="shrink-0 text-xs tabular-nums text-muted">{entry.time}</span>
              </div>
              <p className="mt-0.5 pb-2.5 text-xs text-muted">{entry.detail}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}
