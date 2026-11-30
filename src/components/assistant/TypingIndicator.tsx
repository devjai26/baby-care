import { Sparkles } from 'lucide-react'

/** Three softly pulsing dots while an answer is on its way. */
export function TypingIndicator() {
  return (
    <div className="flex items-end gap-2.5">
      <span
        aria-hidden="true"
        className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-sage-soft text-primary-dark"
      >
        <Sparkles size={15} />
      </span>
      <div
        role="status"
        className="flex items-center gap-1.5 rounded-2xl rounded-bl-md border border-line bg-surface px-4 py-3.5 shadow-soft"
      >
        <span className="sr-only">Nurturely is thinking</span>
        {[0, 1, 2].map((dot) => (
          <span
            key={dot}
            aria-hidden="true"
            className="h-2 w-2 animate-bounce rounded-full bg-primary/55"
            style={{ animationDelay: `${dot * 140}ms`, animationDuration: '1s' }}
          />
        ))}
      </div>
    </div>
  )
}
