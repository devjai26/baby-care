/**
 * Minimal local typings for the Web Speech API's recognition side.
 *
 * The TypeScript lib bundled with this project already ships the event and
 * result types (`SpeechRecognitionEvent`, `SpeechRecognitionResultList`, …) but
 * not the `SpeechRecognition` interface or its constructors. Rather than reach
 * for `any`, we declare just the missing pieces here.
 *
 * Nothing in this file declares behaviour — it only describes what browsers
 * expose. Support is still detected at runtime, never assumed.
 */

interface SpeechRecognition extends EventTarget {
  /** BCP-47 tag, e.g. `en-IN`. */
  lang: string
  continuous: boolean
  interimResults: boolean
  maxAlternatives: number
  start(): void
  stop(): void
  abort(): void
  onstart: (() => void) | null
  onaudiostart: (() => void) | null
  onaudioend: (() => void) | null
  onspeechstart: (() => void) | null
  onspeechend: (() => void) | null
  onnomatch: ((event: SpeechRecognitionEvent) => void) | null
  onresult: ((event: SpeechRecognitionEvent) => void) | null
  onerror: ((event: SpeechRecognitionErrorEvent) => void) | null
  onend: (() => void) | null
}

interface SpeechRecognitionConstructor {
  new (): SpeechRecognition
}

interface Window {
  /** Standard name. */
  SpeechRecognition?: SpeechRecognitionConstructor
  /** Chrome/Safari still expose the prefixed constructor. */
  webkitSpeechRecognition?: SpeechRecognitionConstructor
}
