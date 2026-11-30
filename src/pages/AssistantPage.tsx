import { useEffect, useRef, useState } from 'react'
import { CircleAlert, Eraser, RotateCcw, Sparkles } from 'lucide-react'

import { ChatComposer } from '../components/assistant/ChatComposer'
import { ChatMessageBubble } from '../components/assistant/ChatMessageBubble'
import { ChatWelcome } from '../components/assistant/ChatWelcome'
import { TypingIndicator } from '../components/assistant/TypingIndicator'
import { VoiceBar } from '../components/assistant/VoiceBar'
import { VoiceSettingsSheet } from '../components/assistant/VoiceSettingsSheet'
import { Button } from '../components/ui/Button'
import { Sheet } from '../components/ui/Sheet'
import { DEMO_PROFILE } from '../data/demo'
import { useChat } from '../hooks/useChat'
import { useNavigation } from '../hooks/useNavigation'
import { useVoiceAssistant } from '../hooks/useVoiceAssistant'
import { formatBabyAge } from '../utils/date'

export function AssistantPage() {
  const { messages, status, errorMessage, canRetry, isBusy, sendMessage, retry, clearConversation } =
    useChat()
  const { pendingPrompt, consumePendingPrompt } = useNavigation()
  const voice = useVoiceAssistant()

  const [confirmClear, setConfirmClear] = useState(false)
  const [voiceSettingsOpen, setVoiceSettingsOpen] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)
  const handledPromptRef = useRef<string | null>(null)

  // A question handed over from Home (or anywhere else) is sent on arrival — once.
  useEffect(() => {
    if (!pendingPrompt || handledPromptRef.current === pendingPrompt) return

    handledPromptRef.current = pendingPrompt
    consumePendingPrompt()
    sendMessage(pendingPrompt)
  }, [pendingPrompt, consumePendingPrompt, sendMessage])

  // Keep the newest turn in view as the thread grows.
  useEffect(() => {
    const node = scrollRef.current
    if (!node) return

    node.scrollTo({ top: node.scrollHeight, behavior: 'smooth' })
  }, [messages, status])

  const lastAssistantId = [...messages].reverse().find((message) => message.role === 'assistant')?.id
  const hasMessages = messages.length > 0

  return (
    <div className="space-y-4 sm:space-y-5">
      <header className="px-1">
        <h1 className="text-2xl font-semibold tracking-tight text-ink sm:text-[26px]">
          Ask Nurturely
        </h1>
        <p className="mt-1 text-[14px] leading-relaxed text-muted">
          A calm place for the questions that come up at 3am.
        </p>
      </header>

      <section
        aria-label="Conversation with Nurturely"
        className="flex h-[70vh] min-h-[460px] flex-col overflow-hidden rounded-3xl border border-line bg-background shadow-soft"
      >
        <div className="flex items-center gap-3 border-b border-line bg-surface px-4 py-3 sm:px-5">
          <span
            aria-hidden="true"
            className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-sage-soft text-primary-dark"
          >
            <Sparkles size={18} />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-[15px] font-semibold tracking-tight text-ink">Nurturely</p>
            <p className="truncate text-[12px] text-muted">
              Here for you · Helping with {DEMO_PROFILE.babyName} ·{' '}
              {formatBabyAge(DEMO_PROFILE.babyAgeInDays)}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setConfirmClear(true)}
            disabled={!hasMessages}
            aria-label="Clear conversation"
            title="Clear conversation"
            className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-muted transition hover:bg-sage-soft/70 hover:text-ink disabled:pointer-events-none disabled:opacity-40"
          >
            <Eraser size={17} />
          </button>
        </div>

        <div ref={scrollRef} className="flex-1 overflow-y-auto px-3 py-4 sm:px-5 sm:py-5">
          {hasMessages ? (
            <div className="space-y-4">
              {messages.map((message) => (
                <ChatMessageBubble
                  key={message.id}
                  message={message}
                  isLastAssistant={message.id === lastAssistantId}
                  disabled={isBusy}
                  onSuggestion={sendMessage}
                />
              ))}

              {isBusy ? <TypingIndicator /> : null}

              {status === 'error' && errorMessage ? (
                <div
                  role="alert"
                  className="flex animate-fade-in flex-col gap-3 rounded-2xl border border-line bg-surface px-4 py-3 shadow-soft sm:flex-row sm:items-center sm:justify-between"
                >
                  <p className="flex items-start gap-2 text-[13px] leading-relaxed text-ink">
                    <CircleAlert size={16} className="mt-px shrink-0 text-muted" />
                    <span>{errorMessage}</span>
                  </p>
                  {canRetry ? (
                    <Button variant="secondary" onClick={retry} className="shrink-0">
                      <RotateCcw size={15} />
                      Try again
                    </Button>
                  ) : null}
                </div>
              ) : null}
            </div>
          ) : (
            <ChatWelcome onSelect={sendMessage} disabled={isBusy} />
          )}
        </div>

        <VoiceBar
          state={voice.state}
          statusLabel={voice.statusLabel}
          interimTranscript={voice.interimTranscript}
          language={voice.language}
          languageOptions={voice.languageOptions}
          onLanguageChange={voice.setLanguage}
          speakResponses={voice.speakResponses}
          onSpeakResponsesChange={voice.setSpeakResponses}
          isListening={voice.isListening}
          isSpeaking={voice.isSpeaking}
          canRetryRecognition={voice.isRecognitionSupported}
          onStop={() => {
            // One of the two is active; stop whichever it is.
            if (voice.isListening) {
              voice.stopListening()
              return
            }
            voice.stopSpeaking()
          }}
          onRetry={voice.retryListening}
          onOpenSettings={() => setVoiceSettingsOpen(true)}
        />

        <ChatComposer
          value={voice.draft}
          onChange={voice.setDraft}
          onSend={voice.send}
          disabled={isBusy}
          isListening={voice.isListening}
          isVoiceSupported={voice.isRecognitionSupported}
          onToggleMic={voice.toggleMic}
        />
      </section>

      <VoiceSettingsSheet
        open={voiceSettingsOpen}
        onClose={() => setVoiceSettingsOpen(false)}
        language={voice.language}
        languageOptions={voice.languageOptions}
        onLanguageChange={voice.setLanguage}
        speakResponses={voice.speakResponses}
        onSpeakResponsesChange={voice.setSpeakResponses}
        autoSendTranscript={voice.autoSendTranscript}
        onAutoSendTranscriptChange={voice.setAutoSendTranscript}
        synthesisSupported={voice.isSynthesisSupported}
        capabilityNotice={voice.capabilityNotice}
      />

      <Sheet
        open={confirmClear}
        title="Clear this conversation?"
        description="Every message in this session will be removed. This can't be undone."
        onClose={() => setConfirmClear(false)}
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
          <Button variant="secondary" onClick={() => setConfirmClear(false)}>
            Keep conversation
          </Button>
          <Button
            onClick={() => {
              // Never leave an answer talking after its conversation is gone.
              voice.stopSpeaking()
              clearConversation()
              setConfirmClear(false)
            }}
          >
            Clear conversation
          </Button>
        </div>
      </Sheet>
    </div>
  )
}
