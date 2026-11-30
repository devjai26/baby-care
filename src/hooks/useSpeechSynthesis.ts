import { useCallback, useEffect, useRef, useState } from 'react'

/**
 * Text-to-speech via the browser's SpeechSynthesis API.
 *
 * The caller decides *what* to read (only ever the newest answer). This hook
 * deals with voices, playback, interruption, and the many ways devices differ:
 * voice lists arrive asynchronously, a language may have no installed voice, and
 * synthesis can fail halfway. None of that is allowed to crash the app — the
 * answer always stays readable on screen.
 */

function isSpeechSupported(): boolean {
  if (typeof window === 'undefined') return false

  return 'speechSynthesis' in window && typeof window.SpeechSynthesisUtterance === 'function'
}

/** `en_IN` and `en-IN` mean the same language; compare on a normalised form. */
function normaliseTag(tag: string): string {
  return tag.replace(/_/g, '-').toLowerCase()
}

function baseLanguage(tag: string): string {
  return normaliseTag(tag).split('-')[0] ?? ''
}

function findVoice(voices: SpeechSynthesisVoice[], lang: string): SpeechSynthesisVoice | null {
  const wanted = normaliseTag(lang)

  return (
    voices.find((voice) => normaliseTag(voice.lang) === wanted) ??
    voices.find((voice) => baseLanguage(voice.lang) === baseLanguage(wanted)) ??
    voices.find((voice) => baseLanguage(voice.lang) === 'en') ??
    voices[0] ??
    null
  )
}

/**
 * Turns a rendered answer into something worth hearing: emphasis markers, list
 * markers and hard line breaks are removed so nothing is read as punctuation.
 */
export function toSpeakableText(text: string): string {
  return text
    .replace(/\*\*(.+?)\*\*/g, '$1')
    .replace(/^[ \t]*[-*•][ \t]+/gm, '')
    .replace(/^[ \t]*\d+[.)][ \t]+/gm, '')
    .replace(/[ \t]+/g, ' ')
    .replace(/\n+/g, '. ')
    .replace(/([.!?:;,])[ \t]*\.[ \t]*/g, '$1 ')
    .replace(/\.[ \t]*\./g, '.')
    .trim()
}

export interface UseSpeechSynthesisOptions {
  /** BCP-47 tag used for playback. Changing it affects the next utterance. */
  lang: string
}

export interface SpeechSynthesisControls {
  isSupported: boolean
  isSpeaking: boolean
  isPaused: boolean
  /** Set when playback itself failed — never a raw browser message. */
  errorMessage: string | null
  clearError: () => void
  /** Voices the device actually offers; may legitimately be empty. */
  voices: SpeechSynthesisVoice[]
  /** False when nothing on this device speaks `lang` — a fallback is used. */
  hasVoiceFor: (lang: string) => boolean
  speak: (text: string) => void
  stop: () => void
  pause: () => void
  resume: () => void
}

export function useSpeechSynthesis({ lang }: UseSpeechSynthesisOptions): SpeechSynthesisControls {
  const [isSupported] = useState(isSpeechSupported)
  const [isSpeaking, setIsSpeaking] = useState(false)
  const [isPaused, setIsPaused] = useState(false)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([])

  const voicesRef = useRef<SpeechSynthesisVoice[]>([])
  const langRef = useRef(lang)
  /** Chrome drops the utterance if nothing references it. */
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null)
  const startTimerRef = useRef<number | null>(null)

  langRef.current = lang

  const clearError = useCallback(() => {
    setErrorMessage(null)
  }, [])

  const clearStartTimer = useCallback(() => {
    if (startTimerRef.current === null) return

    window.clearTimeout(startTimerRef.current)
    startTimerRef.current = null
  }, [])

  // Voices load asynchronously — and in some browsers only after this event.
  useEffect(() => {
    if (!isSupported) return

    const synth = window.speechSynthesis

    const refresh = () => {
      const available = synth.getVoices()
      voicesRef.current = available
      setVoices(available)
    }

    refresh()
    synth.addEventListener('voiceschanged', refresh)

    return () => {
      synth.removeEventListener('voiceschanged', refresh)
    }
  }, [isSupported])

  const stop = useCallback(() => {
    clearStartTimer()
    utteranceRef.current = null
    setIsSpeaking(false)
    setIsPaused(false)

    if (!isSupported) return

    try {
      window.speechSynthesis.cancel()
    } catch {
      // Nothing was playing.
    }
  }, [clearStartTimer, isSupported])

  const speak = useCallback(
    (text: string) => {
      const spoken = toSpeakableText(text)
      if (spoken.length === 0) return

      if (!isSupported) {
        setErrorMessage(
          "This browser can't read answers aloud. The answer is shown above so you can read it.",
        )
        return
      }

      // Never queue behind an answer that is still talking.
      stop()
      setErrorMessage(null)

      const synth = window.speechSynthesis
      const wanted = langRef.current
      const voice = findVoice(voicesRef.current, wanted)

      const utterance = new SpeechSynthesisUtterance(spoken)
      utterance.lang = wanted
      if (voice) utterance.voice = voice

      utterance.onstart = () => {
        setIsSpeaking(true)
        setIsPaused(false)
      }
      utterance.onend = () => {
        utteranceRef.current = null
        setIsSpeaking(false)
        setIsPaused(false)
      }
      utterance.onerror = () => {
        utteranceRef.current = null
        setIsSpeaking(false)
        setIsPaused(false)
        setErrorMessage('The answer could not be read aloud. You can read it on screen instead.')
      }

      utteranceRef.current = utterance

      // Some browsers ignore a `speak` issued in the same tick as `cancel`.
      startTimerRef.current = window.setTimeout(() => {
        startTimerRef.current = null

        try {
          synth.speak(utterance)
        } catch {
          utteranceRef.current = null
          setIsSpeaking(false)
          setErrorMessage('The answer could not be read aloud. You can read it on screen instead.')
        }
      }, 0)
    },
    [isSupported, stop],
  )

  const pause = useCallback(() => {
    if (!isSupported || !window.speechSynthesis.speaking) return

    try {
      window.speechSynthesis.pause()
      setIsPaused(true)
    } catch {
      // Some browsers do not implement pause; playback simply continues.
    }
  }, [isSupported])

  const resume = useCallback(() => {
    if (!isSupported) return

    try {
      window.speechSynthesis.resume()
      setIsPaused(false)
    } catch {
      // Nothing was paused.
    }
  }, [isSupported])

  const hasVoiceFor = useCallback((voiceLang: string) => {
    const wanted = normaliseTag(voiceLang)

    return voicesRef.current.some(
      (voice) =>
        normaliseTag(voice.lang) === wanted ||
        baseLanguage(voice.lang) === baseLanguage(wanted),
    )
  }, [])

  // Leaving the assistant stops playback — the app never keeps talking in the
  // background. This covers navigation as well as unmount.
  useEffect(() => {
    return () => {
      clearStartTimer()
      utteranceRef.current = null

      if (!isSupported) return

      try {
        window.speechSynthesis.cancel()
      } catch {
        // Nothing was playing.
      }
    }
  }, [clearStartTimer, isSupported])

  return {
    isSupported,
    isSpeaking,
    isPaused,
    errorMessage,
    clearError,
    voices,
    hasVoiceFor,
    speak,
    stop,
    pause,
    resume,
  }
}
