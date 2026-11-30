import { QUICK_ACTIONS } from '../../data/demo'
import { useNavigation } from '../../hooks/useNavigation'
import { SectionHeading } from '../ui/SectionHeading'
import { useToast } from '../ui/Toast'
import { cn } from '../ui/cn'
import { toneBadge } from '../ui/tone'

export function QuickActions() {
  const { navigate } = useNavigation()
  const { showToast } = useToast()

  return (
    <section>
      <SectionHeading
        title="Quick actions"
        description="The things you do most, one tap away."
      />

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
        {QUICK_ACTIONS.map((action) => (
          <button
            key={action.key}
            type="button"
            onClick={() => {
              if (action.navigateTo) {
                navigate(action.navigateTo)
              }
              showToast(action.toast)
            }}
            className="group flex flex-col items-start gap-3 rounded-2xl border border-line bg-surface p-4 text-left shadow-soft transition hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-lift active:translate-y-0"
          >
            <span
              className={cn(
                'grid h-11 w-11 place-items-center rounded-xl transition',
                toneBadge[action.tone],
              )}
            >
              <action.icon size={20} />
            </span>
            <span className="min-w-0">
              <span className="block text-sm font-semibold text-ink">{action.label}</span>
              <span className="mt-0.5 block text-xs text-muted">{action.description}</span>
            </span>
          </button>
        ))}
      </div>
    </section>
  )
}
