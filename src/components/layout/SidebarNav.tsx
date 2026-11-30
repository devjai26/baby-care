import { Bell, Settings } from 'lucide-react'

import { DEMO_PROFILE } from '../../data/demo'
import { NAV_ITEMS } from '../../data/navigation'
import { useNavigation } from '../../hooks/useNavigation'
import { cn } from '../ui/cn'
import { Avatar } from './Avatar'
import { BrandMark } from './BrandMark'

interface SidebarNavProps {
  onOpenSettings: () => void
}

export function SidebarNav({ onOpenSettings }: SidebarNavProps) {
  const { route, navigate } = useNavigation()

  return (
    <aside className="fixed inset-y-0 left-0 z-30 hidden w-72 flex-col border-r border-line bg-surface/60 px-5 py-7 backdrop-blur lg:flex">
      <BrandMark />

      <nav aria-label="Main" className="mt-9 flex flex-1 flex-col gap-1">
        {NAV_ITEMS.map((item) => {
          const active = route === item.key

          return (
            <button
              key={item.key}
              type="button"
              onClick={() => navigate(item.key)}
              aria-current={active ? 'page' : undefined}
              className={cn(
                'group flex items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-medium transition',
                active
                  ? 'bg-sage-soft text-primary-dark'
                  : 'text-muted hover:bg-sage-soft/50 hover:text-ink',
              )}
            >
              <item.icon
                size={19}
                strokeWidth={active ? 2.3 : 2}
                className={cn('shrink-0', active ? 'text-primary-dark' : 'text-muted')}
              />
              <span className="truncate">{item.label}</span>
            </button>
          )
        })}
      </nav>

      <div className="rounded-2xl border border-line bg-background/70 p-3.5">
        <p className="flex items-center gap-2 text-[12px] font-semibold text-ink">
          <Bell size={14} className="text-primary" />
          Demo data
        </p>
        <p className="mt-1.5 text-[12px] leading-relaxed text-muted">
          Aarav&apos;s numbers are seeded samples so you can review the dashboard. Nothing here is
          live tracking.
        </p>
      </div>

      <button
        type="button"
        onClick={onOpenSettings}
        className="mt-5 flex items-center gap-3 rounded-2xl border border-line bg-surface p-3 text-left transition hover:border-primary/30 hover:shadow-soft"
      >
        <Avatar label={DEMO_PROFILE.parentName} className="h-9 w-9 text-sm" />
        <span className="min-w-0 flex-1">
          <span className="block truncate text-[13px] font-semibold text-ink">
            {DEMO_PROFILE.parentName}
          </span>
          <span className="block truncate text-[11.5px] text-muted">
            {DEMO_PROFILE.preferredLanguage}
          </span>
        </span>
        <Settings size={16} className="shrink-0 text-muted" />
      </button>
    </aside>
  )
}
