import { NAV_ITEMS } from '../../data/navigation'
import { useNavigation } from '../../hooks/useNavigation'
import { cn } from '../ui/cn'

export function MobileNav() {
  const { route, navigate } = useNavigation()

  return (
    <nav
      aria-label="Main"
      className="pb-safe fixed inset-x-0 bottom-0 z-40 border-t border-line bg-surface/95 backdrop-blur lg:hidden"
    >
      <ul className="mx-auto grid max-w-md grid-cols-5 gap-0.5 px-2 pt-2">
        {NAV_ITEMS.map((item) => {
          const active = route === item.key

          return (
            <li key={item.key}>
              <button
                type="button"
                onClick={() => navigate(item.key)}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'flex w-full flex-col items-center gap-1.5 rounded-xl pt-1 pb-0.5 transition',
                  active ? 'text-primary-dark' : 'text-muted',
                )}
              >
                <span
                  className={cn(
                    'grid h-8 w-12 place-items-center rounded-full transition',
                    active ? 'bg-sage-soft' : 'bg-transparent',
                  )}
                >
                  <item.icon size={19} strokeWidth={active ? 2.3 : 2} />
                </span>
                <span className="w-full truncate text-center text-[10.5px] leading-none font-medium">
                  {item.shortLabel}
                </span>
              </button>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
