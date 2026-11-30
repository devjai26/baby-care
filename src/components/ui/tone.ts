import type { Tone } from '../../types'

/**
 * Tone → Tailwind class maps.
 *
 * The literal class strings live here (not in `src/data`) so demo data stays
 * free of presentation concerns and Tailwind can still statically detect them.
 */
export const toneBadge: Record<Tone, string> = {
  sage: 'bg-sage-soft text-primary-dark',
  peach: 'bg-peach text-peach-ink',
  lavender: 'bg-lavender text-lavender-ink',
  sky: 'bg-sky text-sky-ink',
  sand: 'bg-sand text-sand-ink',
}
