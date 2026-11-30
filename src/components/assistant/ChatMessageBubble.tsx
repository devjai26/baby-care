import { Sparkles } from 'lucide-react'

import type { ChatMessage } from '../../types'
import { formatClockTime } from '../../utils/date'
import { cn } from '../ui/cn'
import { RichText } from './RichText'
import { SafetyNotice } from './SafetyNotice'

interface ChatMessageBubbleProps {
  message: ChatMessage
  /** Only the newest assistant turn offers follow-up chips. */
  isLastAssistant: boolean
  disabled: boolean
  onSuggestion: (text: string) => void
}

export function ChatMessageBubble({
  message,
  isLastAssistant,
  disabled,
  onSuggestion,
}: ChatMessageBubbleProps) {
  const isUser = message.role === 'user'
  const safetyLevel = message.safetyLevel ?? 'normal'
  const suggestions = isLastAssistant && safetyLevel !== 'urgent' ? message.suggestions ?? [] : []

  return (
    <div className={cn('flex animate-fade-in gap-2.5', isUser ? 'flex-row-reverse' : 'flex-row')}>
      {isUser ? null : (
        <span
          aria-hidden="true"
          className="grid h-8 w-8 shrink-0 place-items-center self-end rounded-full bg-sage-soft text-primary-dark"
        >
          <Sparkles size={15} />
        </span>
      )}

      <div className={cn('flex min-w-0 max-w-[86%] flex-col', isUser ? 'items-end' : 'items-start')}>
        <div
          className={cn(
            'w-full rounded-2xl px-4 py-3 text-[14.5px] shadow-soft',
            isUser
              ? 'rounded-br-md bg-primary text-white'
              : 'rounded-bl-md border border-line bg-surface text-ink',
          )}
        >
          {isUser ? (
            <p className="leading-relaxed whitespace-pre-wrap">{message.content}</p>
          ) : (
            <>
              <SafetyNotice level={safetyLevel} />
              <RichText text={message.content} />
              {message.mode === 'demo' ? (
                <p className="mt-3 border-t border-line pt-2 text-[11.5px] text-muted">
                  Preconfigured answer · demo mode (not generated live)
                </p>
              ) : null}
            </>
          )}
        </div>

        <span className="mt-1 px-1 text-[11px] text-muted">{formatClockTime(message.createdAt)}</span>

        {suggestions.length > 0 ? (
          <div className="mt-2 flex flex-wrap gap-2">
            {suggestions.map((suggestion) => (
              <button
                key={suggestion}
                type="button"
                disabled={disabled}
                onClick={() => onSuggestion(suggestion)}
                className="rounded-xl border border-line bg-surface px-3 py-1.5 text-[12.5px] font-medium text-primary-dark transition hover:border-primary/40 hover:bg-sage-soft/50 disabled:pointer-events-none disabled:opacity-50"
              >
                {suggestion}
              </button>
            ))}
          </div>
        ) : null}
      </div>
    </div>
  )
}
