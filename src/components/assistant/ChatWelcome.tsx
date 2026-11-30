import { ShieldCheck, Sparkles } from 'lucide-react'

import { DEMO_PROFILE, SUGGESTED_QUESTIONS } from '../../data/demo'

interface ChatWelcomeProps {
  onSelect: (question: string) => void
  disabled: boolean
}

/** First impression of the chat: a warm greeting plus four real openers. */
export function ChatWelcome({ onSelect, disabled }: ChatWelcomeProps) {
  return (
    <div className="flex flex-col items-start gap-4 py-2">
      <span
        aria-hidden="true"
        className="grid h-12 w-12 place-items-center rounded-2xl bg-sage-soft text-primary-dark"
      >
        <Sparkles size={22} />
      </span>

      <div>
        <h2 className="text-lg font-semibold tracking-tight text-ink">
          Hi {DEMO_PROFILE.parentName}! I&apos;m here to help you navigate{' '}
          {DEMO_PROFILE.babyName}&apos;s early days.
        </h2>
        <p className="mt-1.5 max-w-md text-[14.5px] leading-relaxed text-muted">
          No question is too small. What would you like help with?
        </p>
      </div>

      <div className="w-full">
        <p className="text-[13px] font-semibold text-ink">Try one of these</p>
        <div className="mt-2.5 grid gap-2 sm:grid-cols-2">
          {SUGGESTED_QUESTIONS.map((question) => (
            <button
              key={question.key}
              type="button"
              disabled={disabled}
              onClick={() => onSelect(question.text)}
              className="flex items-center justify-between gap-3 rounded-2xl border border-line bg-surface px-3.5 py-3 text-left text-[13.5px] font-medium text-primary-dark shadow-soft transition hover:border-primary/40 hover:bg-sage-soft/50 disabled:pointer-events-none disabled:opacity-50"
            >
              <span className="min-w-0">{question.text}</span>
              <span aria-hidden="true" className="shrink-0 text-primary/60">
                &rarr;
              </span>
            </button>
          ))}
        </div>
      </div>

      <p className="flex items-start gap-2 rounded-2xl bg-sage-soft/60 px-3.5 py-3 text-[12.5px] leading-relaxed text-primary-dark">
        <ShieldCheck size={16} className="mt-px shrink-0" />
        <span>
          General guidance only — not a diagnosis and not a substitute for your paediatrician. For
          anything urgent, seek medical care straight away.
        </span>
      </p>
    </div>
  )
}
