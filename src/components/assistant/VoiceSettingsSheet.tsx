import { Info } from 'lucide-react'

import type { VoiceLanguageCode, VoiceLanguageOption } from '../../types'
import { Sheet } from '../ui/Sheet'
import { cn } from '../ui/cn'

interface VoiceSettingsSheetProps {
  open: boolean
  onClose: () => void
  language: VoiceLanguageCode
  languageOptions: VoiceLanguageOption[]
  onLanguageChange: (code: VoiceLanguageCode) => void
  speakResponses: boolean
  onSpeakResponsesChange: (enabled: boolean) => void
  autoSendTranscript: boolean
  onAutoSendTranscriptChange: (enabled: boolean) => void
  /** False when this browser has no speech synthesis at all. */
  synthesisSupported: boolean
  /** Device/browser difference worth telling the parent about, if any. */
  capabilityNotice: string | null
}

function ToggleRow({
  label,
  description,
  checked,
  onChange,
  disabled = false,
}: {
  label: string
  description: string
  checked: boolean
  onChange: (enabled: boolean) => void
  disabled?: boolean
}) {
  return (
    <div className="flex items-start gap-3 rounded-2xl border border-line bg-surface px-4 py-3">
      <div className="min-w-0 flex-1">
        <p className="text-[14px] font-medium text-ink">{label}</p>
        <p className="mt-0.5 text-[12.5px] leading-relaxed text-muted">{description}</p>
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        disabled={disabled}
        onClick={() => onChange(!checked)}
        className={cn(
          'mt-0.5 h-6 w-11 shrink-0 rounded-full border transition disabled:pointer-events-none disabled:opacity-40',
          checked ? 'border-primary/40 bg-primary' : 'border-line bg-sand',
        )}
      >
        <span
          aria-hidden="true"
          className={cn(
            'block h-[18px] w-[18px] rounded-full bg-white shadow-soft transition',
            checked ? 'translate-x-[22px]' : 'translate-x-[3px]',
          )}
        />
      </button>
    </div>
  )
}

export function VoiceSettingsSheet({
  open,
  onClose,
  language,
  languageOptions,
  onLanguageChange,
  speakResponses,
  onSpeakResponsesChange,
  autoSendTranscript,
  onAutoSendTranscriptChange,
  synthesisSupported,
  capabilityNotice,
}: VoiceSettingsSheetProps) {
  return (
    <Sheet
      open={open}
      title="Voice settings"
      description="Nurturely listens in one language at a time, and only while you hold the floor."
      onClose={onClose}
    >
      <div className="space-y-4">
        <fieldset>
          <legend className="text-[13px] font-semibold text-ink">Speaking and listening language</legend>
          <p className="mt-1 text-[12.5px] leading-relaxed text-muted">
            Hinglish isn&apos;t a speech-recognition language, so mixed English and Hindi is heard as
            English. You can always edit the transcript before sending it.
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {languageOptions.map((option) => {
              const isSelected = option.code === language

              return (
                <button
                  key={option.code}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => onLanguageChange(option.code)}
                  className={cn(
                    'rounded-xl border px-3.5 py-2 text-[13px] font-medium transition',
                    isSelected
                      ? 'border-primary/40 bg-sage-soft text-primary-dark'
                      : 'border-line bg-surface text-muted hover:border-primary/35 hover:text-ink',
                  )}
                >
                  {option.label}
                  <span className="ml-1.5 text-[11px] text-muted">{option.code}</span>
                </button>
              )
            })}
          </div>

          {language === 'pa-IN' ? (
            <p className="mt-2 text-[12px] leading-relaxed text-muted">
              Punjabi recognition depends on your browser and device. If it doesn&apos;t pick up your
              words, switch to English or Hindi — or type your question instead.
            </p>
          ) : null}
        </fieldset>

        <ToggleRow
          label="Speak responses"
          description={
            synthesisSupported
              ? 'Read each new answer aloud as soon as it arrives. You can stop it at any time.'
              : "This browser can't read answers aloud, so answers stay on screen for you to read."
          }
          checked={speakResponses && synthesisSupported}
          onChange={onSpeakResponsesChange}
          disabled={!synthesisSupported}
        />

        <ToggleRow
          label="Auto-send recognized speech"
          description="Send a finished transcript without tapping send. Off by default, so you can always check the words first."
          checked={autoSendTranscript}
          onChange={onAutoSendTranscriptChange}
        />

        {capabilityNotice ? (
          <p className="flex items-start gap-2 rounded-2xl border border-caution/70 bg-caution/40 px-4 py-3 text-[12.5px] leading-relaxed text-caution-ink">
            <Info size={15} className="mt-px shrink-0" />
            <span>{capabilityNotice}</span>
          </p>
        ) : null}

        <p className="flex items-start gap-2 rounded-2xl border border-line bg-background px-4 py-3 text-[12px] leading-relaxed text-muted">
          <Info size={15} className="mt-px shrink-0" />
          <span>
            Your browser handles speech, and your device reads answers aloud. Nurturely never records
            or stores audio, and no audio is uploaded to our server. Some browsers use an online
            speech service, so their own privacy terms may apply. A transcript only becomes a
            message in this conversation when you send it.
          </span>
        </p>
      </div>
    </Sheet>
  )
}
