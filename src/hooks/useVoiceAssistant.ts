import { useCallback, useEffect, useMemo, useRef, useState } from 'react'

import { BABY_CONTEXT } from '../data/demo'
import type { VoiceLanguageCode, VoiceLanguageOption, VoiceSettings, VoiceState } from '../types'
import { useChat } from './useChat'
import { useSpeechRecognition } from './useSpeechRecognition'
import { useSpeechSynthesis } from './useSpeechSynthesis'

/**
 * The voice experience, wired into the existing Nurturely conversation.
 *
 * It owns no chat of its own: a spoken question becomes an editable transcript,
 * and that transcript travels through exactly the same `sendMessage` path as a
 * typed one. Text chat keeps working untouched, and there is no wake word, no
 * background listening, and no audio upload anywhere.
 */

const SETTINGS_KEY = 'nurturely.voice.v1'

export const VOICE_LANGUAGES: VoiceLanguageOption[] = [
  { code: 'en-IN', label: 'English', name: 'English' },
  { code: 'hi-IN', label: 'हिन्दी', name: 'Hindi' },
  { code: 'pa-IN', label: 'ਪੰਜਾਬੀ', name: 'Punjabi' },
]

function languageName(code: VoiceLanguageCode): string {
  return VOICE_LANGUAGES.find((option) => option.code === code)?.name ?? 'English'
}

/**
 * The demo profile says "Hinglish". That is fine for written answers, but it is
 * not a speech-recognition language — browsers do not recognise code-switching —
 * so it maps to English and the transcript stays editable.
 */
function defaultLanguageFor(preferred: string): VoiceLanguageCode {
  const value = preferred.trim().toLowerCase()

  if (value.startsWith('hindi') || value === 'hi') return 'hi-IN'
  if (value.startsWith('punjabi') || value === 'pa') return 'pa-IN'

  return 'en-IN'
}

function loadSettings(): VoiceSettings {
  const fallback: VoiceSettings = {
    language: defaultLanguageFor(BABY_CONTEXT.preferredLanguage),
    speakResponses: true,
    autoSendTranscript: false,
  }

  try {
    const raw = window.localStorage.getItem(SETTINGS_KEY)
    if (!raw) return fallback

    const parsed: unknown = JSON.parse(raw)
    if (typeof parsed !== 'object' || parsed === null) return fallback

    const record = parsed as Record<string, unknown>
    const storedLanguage = VOICE_LANGUAGES.find((option) => option.code === record.language)

    return {
      language: storedLanguage?.code ?? fallback.language,
      speakResponses:
        typeof record.speakResponses === 'boolean' ? record.speakResponses : fallback.speakResponses,
      autoSendTranscript:
        typeof record.autoSendTranscript === 'boolean'
          ? record.autoSendTranscript
          : fallback.autoSendTranscript,
    }
  } catch {
    return fallback
  }
}

/** How long to let playback unwind before opening the microphone. */
const PLAYBACK_HANDOVER_MS = 150

export interface VoiceAssistantControls {
  /** The single active voice state. */
  state: VoiceState
  /** One short sentence describing `state`. */
  statusLabel: string
  language: VoiceLanguageCode
  setLanguage: (code: VoiceLanguageCode) => void
  languageOptions: VoiceLanguageOption[]
  /** False when this browser cannot do speech-to-text at all. */
  isRecognitionSupported: boolean
  isListening: boolean
  interimTranscript: string
  toggleMic: () => void
  stopListening: () => void
  /** Restarts listening after an error. */
  retryListening: () => void
  isSynthesisSupported: boolean
  isSpeaking: boolean
  stopSpeaking: () => void
  speakResponses: boolean
  setSpeakResponses: (enabled: boolean) => void
  autoSendTranscript: boolean
  setAutoSendTranscript: (enabled: boolean) => void
  /** Editable text sitting in the composer. */
  draft: string
  setDraft: (value: string) => void
  /** Sends through the existing chat flow and clears the composer. */
  send: (text: string) => void
  /** Anything the parent should know about this device's voice support. */
  capabilityNotice: string | null
}

export function useVoiceAssistant(): VoiceAssistantControls {
  const { messages, isBusy, sendMessage } = useChat()

  const [settings, setSettings] = useState<VoiceSettings>(loadSettings)
  const [draft, setDraft] = useState('')

  const settingsRef = useRef(settings)
  settingsRef.current = settings

  const draftRef = useRef(draft)
  draftRef.current = draft

  useEffect(() => {
    try {
      window.localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings))
    } catch {
      // Settings simply do not persist in this browser.
    }
  }, [settings])

  /** A finished transcript lands in the composer unless hands-free is on. */
  const handleTranscript = useCallback(
    (text: string) => {
      const spoken = text.trim()
      if (spoken.length === 0) return

      if (settingsRef.current.autoSendTranscript && draftRef.current.trim().length === 0) {
        sendMessage(spoken)
        return
      }

      setDraft((current) => {
        const existing = current.trim()
        return existing.length > 0 ? `${existing} ${spoken}` : spoken
      })
    },
    [sendMessage],
  )

  const recognition = useSpeechRecognition({
    lang: settings.language,
    languageName: languageName(settings.language),
    onTranscript: handleTranscript,
  })

  const synthesis = useSpeechSynthesis({ lang: settings.language })

  const { speak, stop: stopSpeaking, isSpeaking } = synthesis

  /** Which assistant turn has already been read aloud. */
  const spokenMessageRef = useRef<string | null>(null)
  const isMountedRef = useRef(false)

  useEffect(() => {
    const lastAssistant = [...messages].reverse().find((message) => message.role === 'assistant')
    const lastId = lastAssistant?.id ?? null

    if (!isMountedRef.current) {
      // A thread restored from this session must not start talking on its own.
      isMountedRef.current = true
      spokenMessageRef.current = lastId
      return
    }

    if (!lastId || lastId === spokenMessageRef.current) return
    spokenMessageRef.current = lastId

    // Only the newest answer is ever read — never the history, and never the
    // timestamps, badges, or suggested questions around it.
    if (!settingsRef.current.speakResponses || !lastAssistant) return

    speak(lastAssistant.content)
  }, [messages, speak])

  // Turning spoken answers off silences whatever is playing right now.
  useEffect(() => {
    if (!settings.speakResponses && isSpeaking) stopSpeaking()
  }, [settings.speakResponses, isSpeaking, stopSpeaking])

  const pendingStartRef = useRef<number | null>(null)

  const clearPendingStart = useCallback(() => {
    if (pendingStartRef.current === null) return

    window.clearTimeout(pendingStartRef.current)
    pendingStartRef.current = null
  }, [])

  useEffect(() => clearPendingStart, [clearPendingStart])

  const toggleMic = useCallback(() => {
    if (recognition.isListening) {
      recognition.stop()
      return
    }

    if (isSpeaking) {
      // Playback first, recording second — the mic must not pick up the answer.
      stopSpeaking()
      pendingStartRef.current = window.setTimeout(() => {
        pendingStartRef.current = null
        recognition.start()
      }, PLAYBACK_HANDOVER_MS)
      return
    }

    recognition.start()
  }, [isSpeaking, recognition, stopSpeaking])

  const retryListening = useCallback(() => {
    recognition.clearError()
    recognition.start()
  }, [recognition])

  const send = useCallback(
    (text: string) => {
      const message = text.trim()
      if (message.length === 0) return

      // A question that is being sent no longer needs the mic, and the previous
      // answer's audio is replaced by whatever comes next.
      recognition.abort()
      synthesis.clearError()
      recognition.clearError()
      stopSpeaking()
      setDraft('')
      sendMessage(message)
    },
    [recognition, synthesis, sendMessage, stopSpeaking],
  )

  const setSpeakResponses = useCallback((enabled: boolean) => {
    setSettings((current) => ({ ...current, speakResponses: enabled }))
  }, [])

  const setAutoSendTranscript = useCallback((enabled: boolean) => {
    setSettings((current) => ({ ...current, autoSendTranscript: enabled }))
  }, [])

  const setLanguage = useCallback((code: VoiceLanguageCode) => {
    setSettings((current) => ({ ...current, language: code }))
  }, [])

  const state: VoiceState = recognition.isListening
    ? 'listening'
    : isSpeaking
      ? 'speaking'
      : isBusy
        ? 'processing'
        : recognition.errorMessage || synthesis.errorMessage
          ? 'error'
          : 'idle'

  const statusLabel = useMemo(() => {
    switch (state) {
      case 'listening':
        return "I'm listening…"
      case 'processing':
        return 'Understanding your question…'
      case 'speaking':
        return 'Nurturely is speaking'
      case 'error':
        return (
          recognition.errorMessage ??
          synthesis.errorMessage ??
          'Voice input stopped unexpectedly. Tap the mic to try again.'
        )
      default:
        return 'Tap the mic to speak'
    }
  }, [state, recognition.errorMessage, synthesis.errorMessage])

  const language = settings.language
  const hasVoiceForLanguage = synthesis.hasVoiceFor(language)

  const capabilityNotice = useMemo(() => {
    if (!recognition.isSupported) {
      return "Voice input isn't supported in this browser. You can type your question instead."
    }

    if (settings.speakResponses && !hasVoiceForLanguage) {
      return `Your device has no ${languageName(language)} voice installed, so answers are read with the closest available voice. They are always shown on screen as well.`
    }

    return null
  }, [recognition.isSupported, settings.speakResponses, hasVoiceForLanguage, language])

  return {
    state,
    statusLabel,
    language,
    setLanguage,
    languageOptions: VOICE_LANGUAGES,
    isRecognitionSupported: recognition.isSupported,
    isListening: recognition.isListening,
    interimTranscript: recognition.interimTranscript,
    toggleMic,
    stopListening: recognition.stop,
    retryListening,
    isSynthesisSupported: synthesis.isSupported,
    isSpeaking,
    stopSpeaking,
    speakResponses: settings.speakResponses,
    setSpeakResponses,
    autoSendTranscript: settings.autoSendTranscript,
    setAutoSendTranscript,
    draft,
    setDraft,
    send,
    capabilityNotice,
  }
}
