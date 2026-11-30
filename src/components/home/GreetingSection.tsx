import { Baby } from 'lucide-react'

import { DEMO_PROFILE } from '../../data/demo'
import { formatBabyAge, formatLongDate, formatShortDate, getBirthDate, getGreeting } from '../../utils/date'

export function GreetingSection() {
  const greeting = getGreeting()
  const birthDate = getBirthDate(DEMO_PROFILE.babyAgeInDays)

  return (
    <section>
      <p className="text-[13px] font-medium text-muted">{formatLongDate()}</p>
      <h1 className="mt-1.5 text-2xl font-semibold tracking-tight text-ink sm:text-[28px]">
        {greeting}, {DEMO_PROFILE.parentName}
      </h1>
      <p className="mt-2 max-w-xl text-[15px] leading-relaxed text-muted">
        You&apos;re doing better than you think. Let&apos;s take today one step at a time.
      </p>

      <div className="mt-5 inline-flex max-w-full items-center gap-3.5 rounded-2xl border border-line bg-surface px-4 py-3 shadow-soft">
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-peach text-peach-ink">
          <Baby size={19} />
        </span>
        <span className="min-w-0">
          <span className="block truncate text-sm font-semibold text-ink">
            {DEMO_PROFILE.babyName}
          </span>
          <span className="block truncate text-xs text-muted">
            {formatBabyAge(DEMO_PROFILE.babyAgeInDays)} · born {formatShortDate(birthDate)}
          </span>
        </span>
      </div>
    </section>
  )
}
