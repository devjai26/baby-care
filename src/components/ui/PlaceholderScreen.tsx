import type { LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'

import { useNavigation } from '../../hooks/useNavigation'
import type { Tone } from '../../types'
import { Button } from './Button'
import { SectionHeading } from './SectionHeading'
import { useToast } from './Toast'
import { cn } from './cn'
import { toneBadge } from './tone'

export interface PlaceholderHighlight {
  key: string
  title: string
  detail: string
  icon: LucideIcon
}

interface PlaceholderScreenProps {
  icon: LucideIcon
  tone: Tone
  title: string
  description: string
  actionLabel: string
  actionToast: string
  highlights: PlaceholderHighlight[]
  /** Page-specific extras rendered between the header and the scope list. */
  children?: ReactNode
}

/**
 * Shared scaffold for destinations that are not implemented yet, so every
 * screen in Phase 1 has real structure instead of an empty state.
 */
export function PlaceholderScreen({
  icon: Icon,
  tone,
  title,
  description,
  actionLabel,
  actionToast,
  highlights,
  children,
}: PlaceholderScreenProps) {
  const { showToast } = useToast()
  const { navigate } = useNavigation()

  return (
    <div className="space-y-9">
      <header className="rounded-3xl border border-line bg-surface p-5 shadow-soft sm:p-7">
        <div className="flex items-start gap-4">
          <span
            className={cn('grid h-14 w-14 shrink-0 place-items-center rounded-2xl', toneBadge[tone])}
          >
            <Icon size={26} strokeWidth={1.9} />
          </span>
          <div className="min-w-0">
            <p className="text-[11.5px] font-semibold tracking-[0.09em] text-muted uppercase">
              Coming soon
            </p>
            <h1 className="mt-1 text-2xl font-semibold tracking-tight text-ink sm:text-[26px]">
              {title}
            </h1>
            <p className="mt-2 max-w-xl text-[15px] leading-relaxed text-muted">{description}</p>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-3">
          <Button onClick={() => showToast(actionToast)}>{actionLabel}</Button>
          <Button variant="secondary" onClick={() => navigate('home')}>
            Back to Home
          </Button>
        </div>
      </header>

      {children}

      <section>
        <SectionHeading title="What this will do" description="Planned for a future update." />
        <ul className="grid gap-3 sm:grid-cols-2">
          {highlights.map((highlight) => (
            <li
              key={highlight.key}
              className="flex items-start gap-3 rounded-2xl border border-line bg-surface p-4 shadow-soft"
            >
              <span
                className={cn(
                  'grid h-9 w-9 shrink-0 place-items-center rounded-xl',
                  toneBadge[tone],
                )}
              >
                <highlight.icon size={17} />
              </span>
              <span className="min-w-0">
                <span className="block text-sm font-semibold text-ink">{highlight.title}</span>
                <span className="mt-0.5 block text-xs leading-relaxed text-muted">
                  {highlight.detail}
                </span>
              </span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
