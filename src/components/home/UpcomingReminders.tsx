import { UPCOMING_REMINDERS } from '../../data/demo'
import { SectionHeading } from '../ui/SectionHeading'
import { cn } from '../ui/cn'
import { toneBadge } from '../ui/tone'

export function UpcomingReminders() {
  return (
    <section>
      <SectionHeading
        title="Upcoming reminders"
        description="Gentle nudges, never loud ones."
      />

      <ul className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-surface shadow-soft">
        {UPCOMING_REMINDERS.map((reminder) => (
          <li key={reminder.key} className="flex items-start gap-3.5 p-4">
            <span
              className={cn(
                'grid h-10 w-10 shrink-0 place-items-center rounded-xl',
                toneBadge[reminder.tone],
              )}
            >
              <reminder.icon size={18} />
            </span>

            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-ink">{reminder.title}</p>
              <p className="mt-0.5 text-xs leading-relaxed text-muted">{reminder.detail}</p>
            </div>

            <span
              className={cn(
                'shrink-0 rounded-full px-2.5 py-1 text-[11px] font-semibold whitespace-nowrap',
                reminder.status === 'upcoming'
                  ? 'bg-sage-soft text-primary-dark'
                  : 'bg-lavender text-lavender-ink',
              )}
            >
              {reminder.time}
            </span>
          </li>
        ))}
      </ul>

      <p className="mt-2 px-1 text-[11.5px] text-muted">
        Demo reminders — scheduling isn&apos;t available yet.
      </p>
    </section>
  )
}
