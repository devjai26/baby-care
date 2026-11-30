import { AudioLines, CircleAlert, Loader, Mic, SlidersHorizontal, Square, Volume2, VolumeX } from 'lucide-react'

import type { VoiceLanguageCode, VoiceLanguageOption, VoiceState } from '../../types'
import { cn } from '../ui/cn'

interface VoiceBarProps {
  state: VoiceState
  statusLabel: string
  interimTranscript: string
  language: VoiceLanguageCode
  languageOptions: VoiceLanguageOption[]
  onLanguageChange: (code: VoiceLanguageCode) => void
  speakResponses: boolean
  onSpeakResponsesChange: (enabled: boolean) => void
  isListening: boolean
  isSpeaking: boolean
  /** Retrying is pointless when the browser has no recognition at all. */
  canRetryRecognition: boolean
  /** Stops whichever of listening/speaking is active. */
  onStop: () => void
  onRetry: () => void
  onOpenSettings: () => void
}

/** Icon and colour per state. The words always carry the meaning; colour is a hint. */
function StateIcon({ state }: { state: VoiceState }) {
  switch (state) {
    case 'listening':
      return <AudioLines size={15} className="shrink-0 animate-pulse text-primary-dark" />
    case 'processing':
      return <Loader size={15} className="shrink-0 animate-spin text-primary-dark" />
    case 'speaking':
      return <Volume2 size={15} className="shrink-0 text-primary-dark" />
    case 'error':
      return <CircleAlert size={15} className="shrink-0 text-urgent-ink" />
    default:
      return <Mic size={15} className="shrink-0 text-muted" />
  }
}

const stateTone: Record<VoiceState, string> = {
  idle: 'text-muted',
  listening: 'text-primary-dark',
  processing: 'text-primary-dark',
  speaking: 'text-primary-dark',
  error: 'text-urgent-ink',
}

const iconButton =
  'grid h-8 w-8 shrink-0 place-items-center rounded-xl border border-line bg-surface text-muted transition hover:border-primary/35 hover:text-ink'

/**
 * The slim strip above the composer: what the app is doing right now, the
 * recognition language, and a way into the voice settings.
 */
export function VoiceBar({
  state,
  statusLabel,
  interimTranscript,
  language,
  languageOptions,
  onLanguageChange,
  speakResponses,
  onSpeakResponsesChange,
  isListening,
  isSpeaking,
  canRetryRecognition,
  onStop,
  onRetry,
  onOpenSettings,
}: VoiceBarProps) {
  const isActive = isListening || isSpeaking

  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-line bg-surface px-3 py-2.5 sm:px-4">
      <div className="flex min-w-0 flex-1 items-center gap-2">
        <span
          role="status"
          aria-live="polite"
          className={cn('flex min-w-0 items-center gap-1.5 text-[12.5px] leading-tight', stateTone[state])}
        >
          <StateIcon state={state} />
          <span className="truncate">{statusLabel}</span>
        </span>

        {isListening && interimTranscript.length > 0 ? (
          <span
            aria-hidden="true"
            className="hidden min-w-0 flex-1 truncate text-[12.5px] text-muted italic sm:block"
          >
            “{interimTranscript}”
          </span>
        ) : null}
      </div>

      <div className="flex shrink-0 items-center gap-1.5">
        {isActive ? (
          <button
            type="button"
            onClick={onStop}
            className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-xl border border-primary/30 bg-sage-soft px-2.5 text-[12px] font-medium text-primary-dark transition hover:border-primary/50"
          >
            <Square size={12} />
            Stop
          </button>
        ) : null}

        {state === 'error' && canRetryRecognition ? (
          <button
            type="button"
            onClick={onRetry}
            className="h-8 shrink-0 rounded-xl border border-line bg-surface px-2.5 text-[12px] font-medium text-ink transition hover:border-primary/35"
          >
            Try again
          </button>
        ) : null}

        <label htmlFor="voice-language" className="sr-only">
          Voice language
        </label>
        <select
          id="voice-language"
          value={language}
          onChange={(event) => onLanguageChange(event.target.value as VoiceLanguageCode)}
          className="h-8 shrink-0 rounded-xl border border-line bg-surface px-2 text-[12px] text-ink focus:border-primary/45 focus:outline-none"
        >
          {languageOptions.map((option) => (
            <option key={option.code} value={option.code}>
              {option.label}
            </option>
          ))}
        </select>

        <button
          type="button"
          onClick={() => onSpeakResponsesChange(!speakResponses)}
          aria-pressed={speakResponses}
          aria-label={speakResponses ? 'Speak responses: on' : 'Speak responses: off'}
          title={speakResponses ? 'Speak responses: on' : 'Speak responses: off'}
          className={cn(
            iconButton,
            speakResponses && 'border-primary/40 bg-sage-soft text-primary-dark',
          )}
        >
          {speakResponses ? <Volume2 size={15} /> : <VolumeX size={15} />}
        </button>

        <button
          type="button"
          onClick={onOpenSettings}
          aria-label="Voice settings"
          title="Voice settings"
          className={iconButton}
        >
          <SlidersHorizontal size={15} />
        </button>
      </div>
    </div>
  )
}
