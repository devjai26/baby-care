import { DEMO_PROFILE } from '../../data/demo'
import { Avatar } from './Avatar'
import { BrandMark } from './BrandMark'

interface MobileHeaderProps {
  onOpenSettings: () => void
}

export function MobileHeader({ onOpenSettings }: MobileHeaderProps) {
  return (
    <header className="pt-safe sticky top-0 z-30 border-b border-line/70 bg-background/85 backdrop-blur lg:hidden">
      <div className="flex items-center justify-between gap-3 px-4 py-3">
        <BrandMark />
        <button
          type="button"
          onClick={onOpenSettings}
          aria-label={`Profile and settings for ${DEMO_PROFILE.parentName}`}
          className="rounded-full transition active:scale-95"
        >
          <Avatar label={DEMO_PROFILE.parentName} className="h-9 w-9 text-sm" />
        </button>
      </div>
    </header>
  )
}
