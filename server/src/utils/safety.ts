/**
 * Lightweight, deliberately conservative safety heuristics.
 *
 * This is a prototype safeguard, not a diagnostic engine. It only tries to
 * answer one question: "does this message read like a possible emergency?"
 * The AI model is still expected to judge context on its own; these signals
 * are combined with (never substituted for) the model's own assessment.
 */

export type SafetyLevel = 'normal' | 'caution' | 'urgent'

export interface SafetyAssessment {
  level: SafetyLevel
  /** Short, safe-to-log labels explaining why the level was raised. */
  reasons: string[]
}

export interface SafetyContext {
  ageInDays?: number
}

/** Fever is an emergency in a young infant, so the cut-off matters. */
const YOUNG_INFANT_DAYS = 90

interface Signal {
  label: string
  pattern: RegExp
}

const URGENT_SIGNALS: Signal[] = [
  {
    label: 'breathing difficulty',
    pattern:
      /\b(can'?t|can not|cannot|unable|hard time|difficult(y)?|trouble|struggl\w*|no|not)\s*(to\s*)?(breathe|breathing|breath)\b/,
  },
  { label: 'not breathing', pattern: /\b(not|stopped|stop)\s+breathing\b|\bno\s+breathing\b/ },
  { label: 'gasping or choking', pattern: /\bgasping\b|\bchoking\b|\bturning blue\b/ },
  {
    label: 'blue, grey or pale lips/skin',
    pattern: /\b(blue|grey|gray|pale|white|mottled)\s+(lips?|face|skin|tongue|nails?|body)\b/,
  },
  {
    label: 'lips or skin changing colour',
    pattern: /\b(turning|turned|going|gone|becoming|become)\s+(blue|grey|gray|pale|white)\b/,
  },
  {
    label: 'unresponsive or unconscious',
    pattern:
      /\bunresponsive\b|\bunconscious\b|\bnot (waking|rousable|responding|responding to)\b|\bwon'?t wake\b|\bhard to wake\b/,
  },
  {
    label: 'seizure or convulsion',
    pattern: /\bseizures?\b|\bconvuls\w*\b|\bfitting\b|\bfits\b/,
  },
  {
    label: 'serious allergic reaction',
    pattern:
      /\banaphyla\w*\b|\bsevere allergic\b|\bswollen (face|throat|tongue|lips)\b|\bhives\b[^.]{0,40}\b(breath|swell|vomit)/,
  },
  {
    label: 'severe dehydration',
    pattern:
      /\bsevere(ly)? dehydrat\w*\b|\bno (wet )?(diapers?|nappies|nappy)\b|\bnot? (peeing|urinating|passing urine)\b|\bsunken (soft spot|fontanelle)\b/,
  },
  {
    label: 'significant injury',
    pattern:
      /\b(fell|fall|fallen|dropped|banged|hit)\b[^.]{0,24}\b(head|floor|ground|stairs|table|bed)\b|\bhead injury\b|\bbleeding (heavily|a lot|that won'?t stop)\b/,
  },
]

const CAUTION_SIGNALS: Signal[] = [
  {
    label: 'persistent or inconsolable crying',
    pattern:
      /\b(inconsolable|non-?stop|won'?t stop|crying for (hours|\d+ hours?)|constant(ly)? crying)\b/,
  },
  {
    label: 'poor feeding',
    pattern:
      /\b(refus\w*|not|won'?t|stopped|stopping)\b[^.]{0,24}\b(feed\w*|eat\w*|nurs\w*|milk|bottle|breast)\b/,
  },
  { label: 'vomiting', pattern: /\bvomit\w*\b|\bthrowing up\b|\bspitting up (a lot|everything|repeatedly)\b/ },
  {
    label: 'rash or skin change',
    pattern: /\brash\b|\bjaundice\w*\b|\byellow\w*\b[^.]{0,20}\b(skin|face|eyes?)\b/,
  },
  { label: 'loose stools', pattern: /\bdiarrh\w*\b|\bloose (stools?|motions?)\b/ },
  { label: 'constipation', pattern: /\bconstipat\w*\b/ },
  {
    label: 'fewer wet diapers',
    pattern: /\b(fewer|less|reduced?|not enough)\b[^.]{0,24}\b(wet )?(diapers?|nappies|nappy|pees?)\b/,
  },
  {
    label: 'noisy or laboured breathing',
    pattern: /\bwheez\w*\b|\bnoisy breathing\b|\bgrunting\b|\bretract\w*\b|\bcongest\w*\b/,
  },
  {
    label: 'umbilical cord concern',
    pattern:
      /\b(umbilical|belly button|navel|cord)\b[^.]{0,30}\b(red|swell\w*|pus|discharge|smell\w*|bleed\w*)/,
  },
  { label: 'eye discharge', pattern: /\b(sticky|discharge|pus|swollen)\b[^.]{0,16}\beyes?\b/ },
  { label: 'weight concern', pattern: /\bnot gaining (weight|enough)\b|\bweight (loss|lost|dropping)\b/ },
  { label: 'common cold symptoms', pattern: /\b(cold|blocked nose|stuffy nose|snuffl\w*|sneez\w*|zukam|cough)\b/ },
]

/**
 * Marks a message as being about *this* baby rather than a general question.
 * Kept deliberately narrow so definitions like "what is a seizure?" stay calm.
 */
const ACTIVE_CONTEXT_MARKERS: RegExp[] = [
  /\bmy (baby|baby's|son|daughter|child|newborn|infant|kid|little one)\b/,
  /\b(he|she|it)('?s| is| was| has| had| keeps| won'?t| isn'?t)\b/,
  /\b(mera|mere|meri|hamara|humara)\b/,
  /\bbaby\b[^.]{0,20}\b(is|has|having|had|keeps|ho|kar|nahi)\b/,
  /\b(having|ho raha|ho gayi|ho gaya|kar raha|kar rahi)\b/,
]

const EDUCATION_PREFIX =
  /^\s*(what|whats|what's|how|why|when|which|who|where|is|are|does|do|did|can|should|could|explain|define|meaning|tell me about|kya|kaise|kyun|kyu|kab)\b/i

const EDUCATION_PHRASES =
  /\b(what is|what are|what's|whats|explain|difference between|meaning of|definition of|kya hota hai|kya hai|kaise hota hai)\b/

function normalize(text: string): string {
  return text.toLowerCase().replace(/\s+/g, ' ').trim()
}

interface FeverSignal {
  urgent: boolean
  caution: boolean
}

/**
 * Fever needs its own logic: a raised temperature in a baby under three months
 * is treated as urgent even without an exact reading.
 */
function assessFever(text: string, ageInDays?: number): FeverSignal {
  const mentionsFever =
    /\b(fever|feverish|temperature|temp|bukhar|hot to touch|warm to touch|burning)\b/.test(text)

  if (!mentionsFever) return { urgent: false, caution: false }

  const highReading =
    /\b(38(\.\d+)?\s*(°\s*c|c\b|celsius)|100\.?[4-9]?\s*(°?\s*f\b|fahrenheit)|\b(39|40|41|42|102|103|104|105|106)(\.\d+)?\b)/.test(
      text,
    )

  if (highReading) return { urgent: true, caution: false }

  // A newborn with any fever needs urgent assessment rather than a wait-and-see.
  if (typeof ageInDays === 'number' && ageInDays < YOUNG_INFANT_DAYS) {
    return { urgent: true, caution: false }
  }

  return { urgent: false, caution: true }
}

const SAFETY_RANK: Record<SafetyLevel, number> = { normal: 0, caution: 1, urgent: 2 }

export function maxSafetyLevel(a: SafetyLevel, b: SafetyLevel): SafetyLevel {
  return SAFETY_RANK[a] >= SAFETY_RANK[b] ? a : b
}

/**
 * Assesses a single parent message. Educational questions ("what is a seizure?")
 * are intentionally not escalated, while first-person symptom reports are.
 */
export function assessSafety(message: string, context: SafetyContext = {}): SafetyAssessment {
  const text = normalize(message)

  if (text.length === 0) return { level: 'normal', reasons: [] }

  const fever = assessFever(text, context.ageInDays)
  const urgentHits = URGENT_SIGNALS.filter((signal) => signal.pattern.test(text)).map(
    (signal) => signal.label,
  )

  if (fever.urgent) urgentHits.push('fever in a young infant')

  const cautionHits = CAUTION_SIGNALS.filter((signal) => signal.pattern.test(text)).map(
    (signal) => signal.label,
  )

  if (fever.caution) cautionHits.push('fever')

  const hasActiveContext = ACTIVE_CONTEXT_MARKERS.some((pattern) => pattern.test(text))
  const isEducational =
    !hasActiveContext && (EDUCATION_PREFIX.test(message.trim()) || EDUCATION_PHRASES.test(text))

  if (urgentHits.length > 0) {
    // "What is a seizure?" is a question about a word, not a baby in trouble.
    return { level: isEducational ? 'normal' : 'urgent', reasons: urgentHits }
  }

  if (cautionHits.length > 0) {
    return { level: 'caution', reasons: cautionHits }
  }

  return { level: 'normal', reasons: [] }
}
