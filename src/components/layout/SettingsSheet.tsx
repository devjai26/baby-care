import { useState } from 'react'
import { Baby, BellRing, Languages } from 'lucide-react'

import { DEMO_PROFILE } from '../../data/demo'
import { formatBabyAge, formatShortDate, getBirthDate } from '../../utils/date'
import { Button } from '../ui/Button'
import { Sheet } from '../ui/Sheet'
import { cn } from '../ui/cn'
import { Avatar } from './Avatar'

interface SettingsSheetProps {
  open: boolean
  onClose: () => void
}

const LANGUAGES = ['Hinglish', 'English', 'हिंदी']

interface Preference {
  key: string
  label: string
  hint: string
  defaultOn: boolean
}

const PREFERENCES: Preference[] = [
  {
    key: 'tips',
    label: 'Daily care tips',
    hint: 'One short, useful note each morning',
    defaultOn: true,
  },
  {
    key: 'feeding',
    label: 'Feeding reminders',
    hint: "Nudges around Aarav's feeding windows",
    defaultOn: true,
  },
  {
    key: 'quiet',
    label: 'Quiet hours',
    hint: 'Mute everything between 10pm and 6am',
    defaultOn: false,
  },
]

export function SettingsSheet({ open, onClose }: SettingsSheetProps) {
  const [language, setLanguage] = useState(DEMO_PROFILE.preferredLanguage)
  const [preferences, setPreferences] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(PREFERENCES.map((preference) => [preference.key, preference.defaultOn])),
  )

  const birthDate = getBirthDate(DEMO_PROFILE.babyAgeInDays)

  return (
    <Sheet
      open={open}
      onClose={onClose}
      title="Profile & settings"
      description="A quick look at how Nurturely is set up for your family."
    >
      <div className="flex items-center gap-3.5 rounded-2xl border border-line bg-background/70 p-4">
        <Avatar label={DEMO_PROFILE.parentName} className="h-12 w-12 text-lg" />
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-ink">{DEMO_PROFILE.parentName}</p>
          <p className="mt-0.5 flex items-center gap-1.5 text-xs text-muted">
            <Baby size={13} className="shrink-0" />
            <span className="truncate">
              {DEMO_PROFILE.babyName} · {formatBabyAge(DEMO_PROFILE.babyAgeInDays)}
            </span>
          </p>
          <p className="mt-0.5 text-xs text-muted">Born {formatShortDate(birthDate)}</p>
        </div>
      </div>

      <section className="mt-6">
        <h3 className="flex items-center gap-2 text-[13px] font-semibold text-ink">
          <Languages size={15} className="text-primary" />
          Preferred language
        </h3>
        <div className="mt-2.5 flex flex-wrap gap-2">
          {LANGUAGES.map((option) => {
            const active = option === language

            return (
              <button
                key={option}
                type="button"
                onClick={() => setLanguage(option)}
                aria-pressed={active}
                className={cn(
                  'h-10 rounded-xl border px-4 text-sm font-medium transition',
                  active
                    ? 'border-primary/30 bg-sage-soft text-primary-dark'
                    : 'border-line bg-surface text-muted hover:border-primary/25 hover:text-ink',
                )}
              >
                {option}
              </button>
            )
          })}
        </div>
      </section>

      <section className="mt-6">
        <h3 className="flex items-center gap-2 text-[13px] font-semibold text-ink">
          <BellRing size={15} className="text-primary" />
          Notifications
        </h3>
        <ul className="mt-1 divide-y divide-line">
          {PREFERENCES.map((preference) => {
            const enabled = preferences[preference.key] ?? false

            return (
              <li key={preference.key} className="flex items-center justify-between gap-4 py-3">
                <div className="min-w-0">
                  <p className="text-sm font-medium text-ink">{preference.label}</p>
                  <p className="mt-0.5 text-xs text-muted">{preference.hint}</p>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={enabled}
                  aria-label={preference.label}
                  onClick={() =>
                    setPreferences((current) => ({
                      ...current,
                      [preference.key]: !enabled,
                    }))
                  }
                  className={cn(
                    'relative h-[26px] w-[44px] shrink-0 rounded-full transition',
                    enabled ? 'bg-primary' : 'bg-line',
                  )}
                >
                  <span
                    className={cn(
                      'absolute top-[4px] h-[18px] w-[18px] rounded-full bg-white shadow-soft transition-all',
                      enabled ? 'left-[22px]' : 'left-[4px]',
                    )}
                  />
                </button>
              </li>
            )
          })}
        </ul>
      </section>

      <p className="mt-4 text-xs leading-relaxed text-muted">
        Preferences aren&apos;t saved yet — Nurturely doesn&apos;t have accounts yet.
      </p>

      <Button variant="secondary" className="mt-5 w-full" onClick={onClose}>
        Done
      </Button>
    </Sheet>
  )
}
