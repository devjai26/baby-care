import { Calendar, ChevronRight, Clock } from 'lucide-react'

import { getCategory } from '../../data/babyCareGuides'
import type { BabyCareGuide } from '../../types'
import { cn } from '../ui/cn'
import { CareArtwork } from './CareArtwork'
import { CARE_PALETTE } from './carePalette'

interface GuideCardProps {
  guide: BabyCareGuide
  onOpen: (id: string) => void
}

/** One guide in the library grid. The whole card is the click target. */
export function GuideCard({ guide, onOpen }: GuideCardProps) {
  const category = getCategory(guide.category)
  const palette = CARE_PALETTE[guide.category]

  return (
    <button
      type="button"
      onClick={() => onOpen(guide.id)}
      aria-label={`Open guide: ${guide.title}`}
      className="group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-surface text-left shadow-soft transition hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-lift active:translate-y-0"
    >
      <CareArtwork icon={guide.icon} category={guide.category} guideId={guide.id} />

      <span className="flex flex-1 flex-col gap-2 p-4">
        <span className="flex items-center gap-2">
          <span className={cn('rounded-full px-2.5 py-1 text-[11px] font-semibold', palette.chip)}>
            {category.label}
          </span>
          <span className="ml-auto inline-flex items-center gap-1 text-[11px] font-medium text-muted">
            <Clock size={12} />
            {guide.readMinutes} min
          </span>
        </span>

        <span className="text-[15px] leading-snug font-semibold text-ink">{guide.title}</span>
        <span className="text-[13px] leading-relaxed text-muted">{guide.summary}</span>

        <span className="mt-auto flex items-center gap-3 pt-2 text-[12px] text-muted">
          <span className="inline-flex items-center gap-1">
            <Calendar size={13} />
            {guide.ageRange}
          </span>
          <span className="ml-auto inline-flex items-center gap-1 font-medium text-primary-dark">
            Read
            <ChevronRight size={13} className="transition group-hover:translate-x-0.5" />
          </span>
        </span>
      </span>
    </button>
  )
}
