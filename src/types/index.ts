import type { LucideIcon } from 'lucide-react'

/** Every top-level destination in the app shell. */
export type RouteKey = 'home' | 'assistant' | 'care' | 'tracker' | 'reminders'

/** Soft accent tones available across the design system. */
export type Tone = 'sage' | 'peach' | 'lavender' | 'sky' | 'sand'

export interface NavItem {
  key: RouteKey
  label: string
  /** Condensed label used by the mobile bottom bar on narrow screens. */
  shortLabel: string
  /** Shown under the page title on placeholder screens. */
  description: string
  icon: LucideIcon
}

export interface ParentProfile {
  parentName: string
  babyName: string
  babyAgeInDays: number
  preferredLanguage: string
}

export interface OverviewStat {
  key: string
  label: string
  value: string
  /** Small qualifier rendered next to the value, e.g. "today". */
  hint: string
  icon: LucideIcon
  tone: Tone
}

export interface QuickAction {
  key: string
  label: string
  description: string
  icon: LucideIcon
  tone: Tone
  /** Message shown in the placeholder toast for this action. */
  toast: string
  /** When set, the shortcut also navigates to this destination. */
  navigateTo?: RouteKey
}

export interface Reminder {
  key: string
  title: string
  detail: string
  time: string
  status: 'upcoming' | 'planned'
  icon: LucideIcon
  tone: Tone
}

export interface ActivityEntry {
  key: string
  title: string
  detail: string
  time: string
  icon: LucideIcon
  tone: Tone
}

export interface SuggestedQuestion {
  key: string
  text: string
}

/* ------------------------------------------------------------------ *
 * Ask Nurturely (Phase 2)
 * ------------------------------------------------------------------ */

/** Who produced a chat turn. Mirrors the backend contract. */
export type ChatRole = 'user' | 'assistant'

export type ChatCategory =
  | 'feeding'
  | 'sleep'
  | 'crying'
  | 'hygiene'
  | 'development'
  | 'health'
  | 'general'

export type SafetyLevel = 'normal' | 'caution' | 'urgent'

/** `demo` means curated, preconfigured answers — never presented as live AI. */
export type ChatMode = 'ai' | 'demo'

/** The only two turn shapes the backend accepts as conversation history. */
export interface ChatTurn {
  role: ChatRole
  content: string
}

/**
 * Baby details sent with every request so answers can be age-aware without the
 * model inventing anything about the child.
 */
export interface BabyContext {
  name: string
  ageInDays: number
  feedingMethod: string
  preferredLanguage: string
}

/** A single rendered message in the conversation. */
export interface ChatMessage {
  id: string
  role: ChatRole
  content: string
  /** ISO timestamp used for the visible time label. */
  createdAt: string
  /** Metadata attached to assistant turns only. */
  category?: ChatCategory
  safetyLevel?: SafetyLevel
  mode?: ChatMode
  /** Follow-up prompts offered under an assistant reply. */
  suggestions?: string[]
}

/* ------------------------------------------------------------------ *
 * Voice (Phase 3)
 * ------------------------------------------------------------------ */

/**
 * The only recognition/synthesis languages offered.
 *
 * Hinglish is deliberately absent: browsers do not recognise code-switching as
 * its own language, so mixed English/Hindi speech is handled in English and the
 * transcript stays editable.
 */
export type VoiceLanguageCode = 'en-IN' | 'hi-IN' | 'pa-IN'

/** The single active voice state. Exactly one applies at any moment. */
export type VoiceState = 'idle' | 'listening' | 'processing' | 'speaking' | 'error'

export interface VoiceLanguageOption {
  code: VoiceLanguageCode
  /** Shown in the selector. */
  label: string
  /** Spoken/plain-English name, used in messages. */
  name: string
}

export interface VoiceSettings {
  language: VoiceLanguageCode
  /** Read each new answer aloud. On by default. */
  speakResponses: boolean
  /** Send a finished transcript without tapping send. Off by default. */
  autoSendTranscript: boolean
}

/* ------------------------------------------------------------------ *
 * Baby Care library (Phase 4)
 * ------------------------------------------------------------------ */

/** Topics the guided library is organised around. */
export type BabyCareCategoryKey =
  | 'feeding'
  | 'sleep'
  | 'hygiene'
  | 'comfort'
  | 'development'
  | 'safety'

export interface BabyCareCategory {
  key: BabyCareCategoryKey
  label: string
  /** One-line summary shown on the filter row and in search. */
  description: string
  icon: LucideIcon
}

/** A single instruction inside a guide. Steps are optional for short guides. */
export interface BabyCareStep {
  title: string
  detail: string
}

/**
 * One educational entry in the Baby Care library.
 *
 * This is curated content, not AI-generated: the copy is written by hand and
 * kept deliberately conservative. It is education, never diagnosis.
 */
export interface BabyCareGuide {
  id: string
  title: string
  category: BabyCareCategoryKey
  /** Short card teaser. */
  summary: string
  /** Opening paragraphs of the guide. */
  intro: string[]
  /** Human-readable age range, e.g. "0–3 months". */
  ageRange: string
  /** Rounded reading estimate, in minutes. */
  readMinutes: number
  /** Extra search terms beyond the title and summary. */
  keywords: string[]
  /** Icon used to build the guide's illustration. */
  icon: LucideIcon
  steps: BabyCareStep[]
  tips: string[]
  /** Things to avoid — always shown as a distinct, cautious block. */
  avoid: string[]
  /** Non-negotiable safety points. */
  safety: string[]
  /** Only present where a guide has warning signs worth listing. */
  whenToSeekHelp?: string[]
  /** Ids of related guides, rendered as navigation. */
  relatedIds: string[]
  /** The one guide surfaced as the featured highlight. */
  featured?: boolean
}

/* ------------------------------------------------------------------ *
 * Baby tracker (Phase 5)
 * ------------------------------------------------------------------ */

/** The three activity kinds a parent can log. */
export type TrackerActivityType = 'feeding' | 'diaper' | 'sleep'

export type FeedingKind = 'breastfeeding' | 'bottle' | 'formula' | 'other'

export type DiaperKind = 'wet' | 'dirty' | 'both'

interface TrackerEntryBase {
  id: string
  /** ISO timestamp of when the activity happened (sleep: when it started). */
  at: string
  /** Free-text note the parent chose to add. */
  notes?: string
}

export interface FeedingEntry extends TrackerEntryBase {
  type: 'feeding'
  feedingKind: FeedingKind
  /** Millilitres — only meaningful for bottle/formula feeds. */
  amountMl?: number
  durationMin?: number
}

export interface DiaperEntry extends TrackerEntryBase {
  type: 'diaper'
  diaperKind: DiaperKind
}

export interface SleepEntry extends TrackerEntryBase {
  type: 'sleep'
  /** ISO timestamp the sleep ended. Duration is derived from `at` → `endedAt`. */
  endedAt: string
}

/** A single record in the baby tracker. */
export type TrackerEntry = FeedingEntry | DiaperEntry | SleepEntry
