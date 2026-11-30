import { useCallback, useEffect, useRef, useState } from 'react'

/**
 * Speech-to-text via the browser's Web Speech API.
 *
 * Everything here is best-effort: support is detected at runtime, every failure
 * mode the API can report is turned into a plain sentence, and no audio ever
 * leaves the browser through this app. Only the final text is handed back to the
 * caller — nothing is uploaded, recorded, or logged.
 */

const UNSUPPORTED_MESSAGE =
  "Voice input isn't supported in this browser. You can type your question instead."

const NO_SPEECH_MESSAGE = "I didn't catch that. Tap the mic and try again, or type your question."

const NETWORK_MESSAGE =
  'The speech service could not be reached. Check your connection, or type your question instead.'

/** Chrome/Safari expose the prefixed constructor; Firefox and others may ship neither. */
function getRecognitionConstructor(): SpeechRecognitionConstructor | null {
  if (typeof window === 'undefined') return null

  return window.SpeechRecognition ?? window.webkitSpeechRecognition ?? null
}

function messageForError(code: string, languageName: string): string {
  switch (code) {
    case 'not-allowed':
    case 'service-not-allowed':
      return 'Microphone access is blocked. You can enable it in your browser settings, or type your question instead.'
    case 'audio-capture':
      return 'No microphone was found. Check that one is connected, or type your question instead.'
    case 'network':
      return NETWORK_MESSAGE
    case 'no-speech':
      return NO_SPEECH_MESSAGE
    case 'language-not-supported':
      return `This browser can't recognise ${languageName}. Try another language, or type your question instead.`
    case 'aborted':
      return 'Voice input stopped. Tap the mic to try again.'
    default:
      return 'Voice input stopped unexpectedly. Tap the mic to try again, or type your question.'
  }
}

export interface UseSpeechRecognitionOptions {
  /** BCP-47 tag applied when a session starts. */
  lang: string
  /** Human name of the language, used in error copy. */
  languageName: string
  /** Called once per session that produced usable text. */
  onTranscript: (text: string) => void
}

export interface SpeechRecognitionControls {
  isSupported: boolean
  isListening: boolean
  /** Live, not-yet-final words — shown as optional feedback while listening. */
  interimTranscript: string
  errorMessage: string | null
  start: () => void
  stop: () => void
  abort: () => void
  clearError: () => void
}

export function useSpeechRecognition({
  lang,
  languageName,
  onTranscript,
}: UseSpeechRecognitionOptions): SpeechRecognitionControls {
  const [isSupported] = useState(() => getRecognitionConstructor() !== null)
  const [isListening, setIsListening] = useState(false)
  const [interimTranscript, setInterimTranscript] = useState('')
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  /** Non-null exactly while a session is open — the guard against double starts. */
  const recognitionRef = useRef<SpeechRecognition | null>(null)
  const finalTextRef = useRef('')
  const interimTextRef = useRef('')
  /** True when the session was ended on purpose, so `end` stays quiet. */
  const silentEndRef = useRef(false)
  /** True when the captured words should be thrown away (an explicit abort). */
  const discardRef = useRef(false)

  // Late-bound values: the handlers are created once per session but must see
  // the latest language and callback without restarting recognition.
  const langRef = useRef(lang)
  const languageNameRef = useRef(languageName)
  const transcriptHandlerRef = useRef(onTranscript)

  useEffect(() => {
    langRef.current = lang
    languageNameRef.current = languageName
    transcriptHandlerRef.current = onTranscript
  })

  const clearError = useCallback(() => {
    setErrorMessage(null)
  }, [])

  const releaseSession = useCallback((recognition: SpeechRecognition) => {
    recognition.onstart = null
    recognition.onresult = null
    recognition.onerror = null
    recognition.onend = null
    recognition.onnomatch = null

    if (recognitionRef.current === recognition) {
      recognitionRef.current = null
    }
  }, [])

  const start = useCallback(() => {
    const Constructor = getRecognitionConstructor()

    if (!Constructor) {
      setErrorMessage(UNSUPPORTED_MESSAGE)
      return
    }

    // One session at a time: a second tap while live is ignored, not doubled up.
    if (recognitionRef.current) return

    finalTextRef.current = ''
    interimTextRef.current = ''
    silentEndRef.current = false
    discardRef.current = false
    setInterimTranscript('')
    setErrorMessage(null)

    const recognition = new Constructor()
    recognition.lang = langRef.current
    recognition.continuous = false
    recognition.interimResults = true
    recognition.maxAlternatives = 1

    recognition.onstart = () => {
      setIsListening(true)
    }

    recognition.onresult = (event: SpeechRecognitionEvent) => {
      let interim = ''

      for (let index = event.resultIndex; index < event.results.length; index += 1) {
        const result = event.results[index]
        const transcript = result?.[0]?.transcript ?? ''

        if (result?.isFinal) {
          finalTextRef.current = `${finalTextRef.current} ${transcript}`.trim()
        } else {
          interim += transcript
        }
      }

      interimTextRef.current = interim.trim()
      setInterimTranscript(interimTextRef.current)
    }

    recognition.onnomatch = () => {
      setErrorMessage(NO_SPEECH_MESSAGE)
    }

    recognition.onerror = (event: SpeechRecognitionErrorEvent) => {
      // An abort we asked for is not something to shout about.
      if (event.error === 'aborted' && silentEndRef.current) return

      setErrorMessage(messageForError(event.error, languageNameRef.current))
    }

    recognition.onend = () => {
      // Whatever was captured survives: final words first, then any interim text
      // the browser never promoted, so a half-recognised question is not lost.
      const captured = `${finalTextRef.current} ${interimTextRef.current}`.trim()
      const wasSilent = silentEndRef.current
      const shouldDiscard = discardRef.current

      releaseSession(recognition)
      setIsListening(false)
      setInterimTranscript('')
      finalTextRef.current = ''
      interimTextRef.current = ''

      if (captured.length > 0 && !shouldDiscard) {
        transcriptHandlerRef.current(captured)
        return
      }

      // Ending with nothing and no explanation — most often the browser heard
      // silence and gave up.
      if (!wasSilent && !shouldDiscard) {
        setErrorMessage((current) => current ?? NO_SPEECH_MESSAGE)
      }
    }

    recognitionRef.current = recognition
    // Optimistic: the permission prompt appears before `start` fires, and the
    // parent should see that the app is waiting on them.
    setIsListening(true)

    try {
      recognition.start()
    } catch {
      // Starting twice in some browsers throws instead of erroring.
      releaseSession(recognition)
      setIsListening(false)
      setErrorMessage('Voice input is already starting. Give it a moment, then tap the mic again.')
    }
  }, [releaseSession])

  const stop = useCallback(() => {
    const recognition = recognitionRef.current
    if (!recognition) return

    // Keep any words already captured: stopping asks the browser to finalise.
    silentEndRef.current = true

    try {
      recognition.stop()
    } catch {
      releaseSession(recognition)
      setIsListening(false)
    }
  }, [releaseSession])

  const abort = useCallback(() => {
    const recognition = recognitionRef.current
    if (!recognition) return

    // An abort means "throw this away" — used when a question is sent without
    // the words still being listened for.
    silentEndRef.current = true
    discardRef.current = true

    try {
      recognition.abort()
    } catch {
      releaseSession(recognition)
      setIsListening(false)
    }
  }, [releaseSession])

  // Leaving the assistant (or the page) ends any open session and detaches the
  // handlers, so nothing keeps listening in the background.
  useEffect(() => {
    return () => {
      const recognition = recognitionRef.current
      if (!recognition) return

      releaseSession(recognition)

      try {
        recognition.abort()
      } catch {
        // The session was already gone.
      }
    }
  }, [releaseSession])

  return {
    isSupported,
    isListening,
    interimTranscript,
    errorMessage,
    start,
    stop,
    abort,
    clearError,
  }
}
