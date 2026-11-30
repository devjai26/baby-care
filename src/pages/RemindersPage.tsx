import { Bell, BellRing, CalendarClock, Clock, Syringe } from 'lucide-react'

import { UPCOMING_REMINDERS } from '../data/demo'
import { getNavItem } from '../data/navigation'
import { PlaceholderScreen } from '../components/ui/PlaceholderScreen'
import { cn } from '../components/ui/cn'
import { toneBadge } from '../components/ui/tone'

const reminders = getNavItem('reminders')

export function RemindersPage() {
  return (
    <PlaceholderScreen
      icon={BellRing}
      tone="sky"
      title={reminders.label}
      description={reminders.description}
      actionLabel="Create a reminder"
      actionToast="Reminders can't be created yet — coming soon."
      highlights={[
        {
          key: 'feeding',
          title: 'Feeding windows',
          detail: 'Nudges timed around the last feed, not a rigid clock.',
          icon: Clock,
        },
        {
          key: 'vaccination',
          title: 'Vaccination schedule',
          detail: 'Age-based schedule you can actually plan around.',
          icon: Syringe,
        },
        {
          key: 'checkups',
          title: 'Check-ups & weigh-ins',
          detail: 'Keep paediatric visits and growth checks on track.',
          icon: CalendarClock,
        },
        {
          key: 'quiet',
          title: 'Quiet-hour aware',
          detail: 'Nothing buzzes during the hours you set as quiet.',
          icon: Bell,
        },
      ]}
    >
      <section>
        <div className="rounded-3xl border border-line bg-surface p-5 shadow-soft sm:p-6">
          <h2 className="text-[15px] font-semibold text-ink">Sample reminders</h2>
          <p className="mt-1.5 text-[13px] leading-relaxed text-muted">
            These two are sample reminders. Scheduling and notifications aren&apos;t available yet.
          </p>

          <ul className="mt-4 divide-y divide-line">
            {UPCOMING_REMINDERS.map((reminder) => (
              <li key={reminder.key} className="flex items-center gap-3.5 py-3.5">
                <span
                  className={cn(
                    'grid h-9 w-9 shrink-0 place-items-center rounded-xl',
                    toneBadge[reminder.tone],
                  )}
                >
                  <reminder.icon size={17} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-medium text-ink">
                    {reminder.title}
                  </span>
                  <span className="mt-0.5 block truncate text-xs text-muted">
                    {reminder.detail}
                  </span>
                </span>
                <span className="shrink-0 text-xs font-semibold whitespace-nowrap text-muted">
                  {reminder.time}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </PlaceholderScreen>
  )
}
