import { cn } from '../ui/cn'

interface AvatarProps {
  label: string
  className?: string
}

/** Simple initial-based avatar. No images or remote assets needed in Phase 1. */
export function Avatar({ label, className }: AvatarProps) {
  return (
    <span
      className={cn(
        'grid shrink-0 place-items-center rounded-full bg-sage-soft font-semibold text-primary-dark',
        className,
      )}
      aria-hidden="true"
    >
      {label.slice(0, 1).toUpperCase()}
    </span>
  )
}
