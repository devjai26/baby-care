import type { LucideIcon } from 'lucide-react'

import type { BabyCareCategoryKey } from '../../types'
import { cn } from '../ui/cn'
import { ART_VARIANTS, CARE_PALETTE, artVariantFor } from './carePalette'

type ArtworkSize = 'card' | 'hero' | 'thumb'

interface CareArtworkProps {
  icon: LucideIcon
  category: BabyCareCategoryKey
  /** Which guide this belongs to — used to vary the shapes stably. */
  guideId: string
  size?: ArtworkSize
  className?: string
}

const SIZES: Record<ArtworkSize, { box: string; disc: string; icon: number }> = {
  card: { box: 'aspect-[5/4]', disc: 'h-16 w-16 rounded-[22px]', icon: 30 },
  hero: {
    box: 'aspect-[16/9] sm:aspect-[3/1]',
    disc: 'h-20 w-20 rounded-[26px] sm:h-24 sm:w-24 sm:rounded-[30px]',
    icon: 42,
  },
  thumb: { box: 'h-14 w-14 shrink-0', disc: 'h-9 w-9 rounded-xl', icon: 18 },
}

/**
 * A coherent, code-drawn illustration for a guide.
 *
 * No remote images are used, so nothing can fail to load: the artwork is a
 * soft wash from the category palette, two decorative shapes, and the guide's
 * icon on a white disc. Coherent across the library, varied per guide.
 */
export function CareArtwork({
  icon: Icon,
  category,
  guideId,
  size = 'card',
  className,
}: CareArtworkProps) {
  const palette = CARE_PALETTE[category]
  const [primaryShape, secondaryShape] = ART_VARIANTS[artVariantFor(guideId) % ART_VARIANTS.length]
  const { box, disc, icon } = SIZES[size]

  return (
    <div
      aria-hidden="true"
      className={cn('relative isolate overflow-hidden', palette.base, box, className)}
    >
      <span className={cn('absolute rounded-full', palette.blobA, primaryShape)} />
      <span className={cn('absolute rounded-full border-[10px] border-white/40', secondaryShape)} />
      <span className="absolute inset-0 grid place-items-center">
        <span className={cn('grid place-items-center bg-surface shadow-soft', disc)}>
          <Icon size={icon} strokeWidth={1.7} className={palette.icon} />
        </span>
      </span>
    </div>
  )
}
