import { useCallback, useEffect, useRef } from 'react'
import type { FormEvent, KeyboardEvent } from 'react'
import { Mic, MicOff, SendHorizontal, Square } from 'lucide-react'

import { cn } from '../ui/cn'

/** Mirrors the backend limit so the user is never surprised by a rejection. */
const MAX_LENGTH = 1000
const NEAR_LIMIT = 900

interface ChatComposerProps {
  /** Controlled so a transcript can be dropped in and edited before sending. */
  value: string
  onChange: (value: string) => void
  onSend: (text: string) => void
  /** True while an answer is in flight — the input stays visible but locked. */
  disabled: boolean
  isListening: boolean
  isVoiceSupported: boolean
  onToggleMic: () => void
}

export function ChatComposer({
  value,
  onChange,
  onSend,
  disabled,
  isListening,
  isVoiceSupported,
  onToggleMic,
}: ChatComposerProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  const resize = useCallback(() => {
    const node = textareaRef.current
    if (!node) return

    node.style.height = 'auto'
    node.style.height = `${Math.min(node.scrollHeight, 132)}px`
  }, [])

  useEffect(() => {
    resize()
  }, [value, resize])

  const submit = () => {
    const text = value.trim()
    if (text.length === 0 || disabled) return

    onSend(text)
    textareaRef.current?.focus()
  }

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    submit()
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    // Enter sends, Shift+Enter inserts a newline.
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault()
      submit()
    }
  }

  const remaining = MAX_LENGTH - value.length
  const canSend = value.trim().length > 0 && !disabled

  return (
    <form
      onSubmit={handleSubmit}
      className="border-t border-line bg-surface/95 px-3 py-3 backdrop-blur sm:px-4"
    >
      <div className="flex items-end gap-2">
        <div className="relative shrink-0">
          <button
            type="button"
            onClick={onToggleMic}
            disabled={disabled}
            aria-label={
              isVoiceSupported
                ? isListening
                  ? 'Stop voice input'
                  : 'Start voice input'
                : 'Voice input is unavailable in this browser'
            }
            aria-pressed={isListening}
            title={
              isVoiceSupported
                ? isListening
                  ? 'Stop voice input'
                  : 'Start voice input'
                : 'Voice input is unavailable in this browser'
            }
            className={cn(
              'grid h-11 w-11 place-items-center rounded-2xl border transition active:scale-95 disabled:pointer-events-none disabled:opacity-60',
              isListening
                ? 'border-primary bg-primary text-white shadow-lift'
                : isVoiceSupported
                  ? 'border-line bg-sage-soft text-primary-dark hover:border-primary/40'
                  : 'border-line bg-background text-muted',
            )}
          >
            {isListening ? (
              <Square size={16} />
            ) : isVoiceSupported ? (
              <Mic size={18} />
            ) : (
              <MicOff size={18} />
            )}
            {isListening ? (
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 animate-pulse rounded-2xl ring-4 ring-primary/25"
              />
            ) : null}
          </button>
        </div>

        <div className="min-w-0 flex-1">
          <label htmlFor="chat-input" className="sr-only">
            Ask Nurturely a question
          </label>
          <textarea
            id="chat-input"
            ref={textareaRef}
            rows={1}
            value={value}
            maxLength={MAX_LENGTH}
            disabled={disabled}
            onChange={(event) => onChange(event.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask anything about your baby…"
            className="block max-h-[132px] w-full resize-none rounded-2xl border border-line bg-background/70 px-4 py-3 text-[15px] leading-relaxed text-ink placeholder:text-muted focus:border-primary/45 focus:outline-none disabled:opacity-60"
          />
        </div>
        <button
          type="submit"
          disabled={!canSend}
          aria-label="Send question"
          className={cn(
            'grid h-11 w-11 shrink-0 place-items-center rounded-2xl transition',
            canSend
              ? 'bg-primary text-white shadow-soft hover:bg-primary-dark active:scale-95'
              : 'bg-sage-soft text-primary/50',
          )}
        >
          <SendHorizontal size={18} />
        </button>
      </div>

      <div className="mt-1.5 flex items-center justify-between px-1 text-[11px] text-muted">
        <span>
          {isVoiceSupported
            ? 'Tap the mic to speak, or type · Enter to send'
            : 'Voice input is unavailable here — type your question instead'}
        </span>
        {remaining <= MAX_LENGTH - NEAR_LIMIT ? <span>{remaining} left</span> : null}
      </div>
    </form>
  )
}
