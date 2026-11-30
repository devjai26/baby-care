import type { BabyCareCategoryKey } from '../../types'

/**
 * Presentation tokens for a category.
 *
 * The literal Tailwind class strings live here — not in `src/data` — so the
 * guide content stays free of styling, and Tailwind can still see the classes.
 */
export interface CarePalette {
  /** Soft base wash behind the illustration. */
  base: string
  /** Decorative shapes inside the illustration. */
  blobA: string
  blobB: string
  /** Badge colours for the category label. */
  chip: string
  /** Icon tint inside the white disc. */
  icon: string
}

export const CARE_PALETTE: Record<BabyCareCategoryKey, CarePalette> = {
  feeding: {
    base: 'bg-sage-soft',
    blobA: 'bg-primary/20',
    blobB: 'bg-peach/80',
    chip: 'bg-sage-soft text-primary-dark',
    icon: 'text-primary-dark',
  },
  sleep: {
    base: 'bg-lavender',
    blobA: 'bg-lavender-ink/20',
    blobB: 'bg-sky/80',
    chip: 'bg-lavender text-lavender-ink',
    icon: 'text-lavender-ink',
  },
  hygiene: {
    base: 'bg-sky',
    blobA: 'bg-sky-ink/20',
    blobB: 'bg-sage-soft/90',
    chip: 'bg-sky text-sky-ink',
    icon: 'text-sky-ink',
  },
  comfort: {
    base: 'bg-peach',
    blobA: 'bg-peach-ink/20',
    blobB: 'bg-sand/90',
    chip: 'bg-peach text-peach-ink',
    icon: 'text-peach-ink',
  },
  development: {
    base: 'bg-sand',
    blobA: 'bg-sand-ink/20',
    blobB: 'bg-lavender/80',
    chip: 'bg-sand text-sand-ink',
    icon: 'text-sand-ink',
  },
  safety: {
    base: 'bg-sage-soft',
    blobA: 'bg-primary/25',
    blobB: 'bg-sky/70',
    chip: 'bg-primary/12 text-primary-dark',
    icon: 'text-primary-dark',
  },
}

/**
 * A few shapes to rotate through so guide cards do not all look identical
 * while staying clearly part of one system.
 */
export const ART_VARIANTS: string[][] = [
  ['-top-4 -left-3 h-20 w-20', 'bottom-3 right-4 h-14 w-14'],
  ['-bottom-5 -right-4 h-24 w-24', 'top-4 left-4 h-12 w-12'],
  ['-top-6 right-2 h-24 w-24', 'bottom-2 left-3 h-16 w-16'],
]

/** Stable, dependency-free variation derived from the guide id. */
export function artVariantFor(id: string): number {
  let total = 0

  for (const character of id) total += character.charCodeAt(0)

  return total % ART_VARIANTS.length
}
