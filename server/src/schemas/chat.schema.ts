import { z } from 'zod'

/**
 * Request/response contracts for `POST /api/chat`.
 *
 * Everything a client sends is treated as untrusted: unknown keys are dropped,
 * message lengths are capped, and conversation history is filtered rather than
 * taken at face value.
 */

export const CHAT_ROLES = ['user', 'assistant'] as const
export const CHAT_CATEGORIES = [
  'feeding',
  'sleep',
  'crying',
  'hygiene',
  'development',
  'health',
  'general',
] as const
export const SAFETY_LEVELS = ['normal', 'caution', 'urgent'] as const

export type ChatRole = (typeof CHAT_ROLES)[number]
export type ChatCategory = (typeof CHAT_CATEGORIES)[number]
export type SafetyLevel = (typeof SAFETY_LEVELS)[number]

/** Maximum characters accepted for a single message. */
export const MAX_MESSAGE_LENGTH = 1000
/** Maximum stored turns replayed to the model (ignoring older messages). */
export const MAX_HISTORY_MESSAGES = 20
/** Maximum length for a single history entry. */
export const MAX_HISTORY_CONTENT_LENGTH = 4000

export interface ChatMessage {
  role: ChatRole
  content: string
}

export const chatRoleSchema = z.enum(CHAT_ROLES)
export const chatCategorySchema = z.enum(CHAT_CATEGORIES)
export const safetyLevelSchema = z.enum(SAFETY_LEVELS)

export const historyMessageSchema = z.object({
  role: chatRoleSchema,
  content: z.string().trim().min(1).max(MAX_HISTORY_CONTENT_LENGTH),
})

/**
 * Accepts whatever the client sent and returns a trustworthy history array:
 * unknown roles and malformed entries are dropped, and only the most recent
 * `MAX_HISTORY_MESSAGES` turns are kept.
 */
export function sanitizeHistory(input: unknown): ChatMessage[] {
  if (!Array.isArray(input)) return []

  const cleaned: ChatMessage[] = []

  for (const entry of input) {
    const parsed = historyMessageSchema.safeParse(entry)

    if (parsed.success) {
      cleaned.push({ role: parsed.data.role, content: parsed.data.content })
    }
  }

  return cleaned.slice(-MAX_HISTORY_MESSAGES)
}

export const babyProfileSchema = z.object({
  name: z.string().trim().min(1).max(60).optional(),
  ageInDays: z.number().int().min(0).max(4000).optional(),
  feedingMethod: z.string().trim().max(60).optional(),
  preferredLanguage: z.string().trim().max(40).optional(),
})

export type BabyProfileInput = z.infer<typeof babyProfileSchema>

export const chatRequestSchema = z.object({
  message: z
    .string()
    .trim()
    .min(1, 'Please type a question before sending.')
    .max(MAX_MESSAGE_LENGTH, `Questions must be ${MAX_MESSAGE_LENGTH} characters or fewer.`),
  conversationHistory: z
    .unknown()
    .optional()
    .transform((value) => sanitizeHistory(value)),
  babyProfile: babyProfileSchema.optional(),
})

export type ChatRequest = z.infer<typeof chatRequestSchema>

/**
 * Shape we ask the model to return. Validated before it ever reaches the
 * client so a malformed model reply is caught rather than rendered.
 */
export const aiReplySchema = z.object({
  reply: z.string().trim().min(1).max(6000),
  suggestions: z
    .array(z.string().trim().min(1).max(180))
    .max(4)
    .optional()
    .default([]),
  category: chatCategorySchema.optional().default('general'),
  safetyLevel: safetyLevelSchema.optional().default('normal'),
})

export type AiReplyPayload = z.infer<typeof aiReplySchema>

/** Successful API response body. */
export interface ChatSuccessResponse {
  success: true
  mode: 'ai' | 'demo'
  reply: string
  suggestions: string[]
  category: ChatCategory
  safetyLevel: SafetyLevel
}

export interface ChatErrorResponse {
  success: false
  error: {
    code: string
    message: string
    retryable: boolean
  }
}
