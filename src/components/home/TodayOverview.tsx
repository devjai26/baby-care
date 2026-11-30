import { TODAY_OVERVIEW } from '../../data/demo'
import { SectionHeading } from '../ui/SectionHeading'
import { cn } from '../ui/cn'
import { toneBadge } from '../ui/tone'

export function TodayOverview() {
  return (
    <section>
      <SectionHeading
        title="Today's overview"
        description="A gentle summary of the last 24 hours."
        badge="Sample data"
      />

      <div className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-3">
        {TODAY_OVERVIEW.map((stat) => (
          <div
            key={stat.key}
            className="flex items-center gap-4 bg-surface p-4 sm:flex-col sm:items-start sm:gap-3 sm:p-5"
          >
            <span
              className={cn('grid h-10 w-10 place-items-center rounded-xl', toneBadge[stat.tone])}
            >
              <stat.icon size={18} />
            </span>
            <div className="min-w-0">
              <p className="text-xs font-medium text-muted">{stat.label}</p>
              <p className="mt-0.5 text-2xl leading-tight font-semibold tracking-tight text-ink">
                {stat.value}
              </p>
              <p className="mt-0.5 truncate text-xs text-muted">{stat.hint}</p>
            </div>
          </div>
        ))}
      </div>

      <p className="mt-2 px-1 text-[11.5px] text-muted">
        Seeded demo numbers — not live tracking.
      </p>
    </section>
  )
}
