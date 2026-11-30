import { BedDouble, Droplets, Milk } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

import type { Tone } from '../../types'
import { formatDuration } from '../../utils/tracker'
import { cn } from '../ui/cn'
import { toneBadge } from '../ui/tone'

interface TrackerSummaryProps {
  feedingCount: number
  diaperCount: number
  sleepMinutes: number
}

interface StatConfig {
  key: string
  label: string
  value: string
  hint: string
  icon: LucideIcon
  tone: Tone
}

function buildStats({ feedingCount, diaperCount, sleepMinutes }: TrackerSummaryProps): StatConfig[] {
  return [
    {
      key: 'feeding',
      label: 'Feedings',
      value: String(feedingCount),
      hint: feedingCount === 1 ? 'session' : 'sessions',
      icon: Milk,
      tone: 'sage',
    },
    {
      key: 'diaper',
      label: 'Diaper changes',
      value: String(diaperCount),
      hint: diaperCount === 1 ? 'change' : 'changes',
      icon: Droplets,
      tone: 'sky',
    },
    {
      key: 'sleep',
      label: 'Sleep',
      value: formatDuration(sleepMinutes),
      hint: sleepMinutes > 0 ? 'logged' : 'none yet',
      icon: BedDouble,
      tone: 'lavender',
    },
  ]
}

export function TrackerSummary(props: TrackerSummaryProps) {
  const stats = buildStats(props)

  return (
    <div className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-3">
      {stats.map((stat) => (
        <div
          key={stat.key}
          className="flex items-center gap-4 bg-surface p-4 sm:flex-col sm:items-start sm:gap-3 sm:p-5"
        >
          <span className={cn('grid h-10 w-10 place-items-center rounded-xl', toneBadge[stat.tone])}>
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
  )
}
