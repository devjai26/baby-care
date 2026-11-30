import { Heart } from 'lucide-react'

import { cn } from '../ui/cn'

interface BrandMarkProps {
  className?: string
}

export function BrandMark({ className }: BrandMarkProps) {
  return (
    <div className={cn('flex items-center gap-2.5', className)}>
      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-primary shadow-soft">
        <Heart size={16} className="text-background" fill="currentColor" strokeWidth={0} />
      </span>
      <span className="text-[17px] leading-none font-semibold tracking-tight text-ink">
        Nurturely
      </span>
    </div>
  )
}
