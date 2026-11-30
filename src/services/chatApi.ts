import type { BabyContext, ChatCategory, ChatMode, ChatTurn, SafetyLevel } from '../types'

/**
 * Thin, typed client for `POST /api/chat`.
 *
 * The backend owns every user-facing error message; this module only decides
 * what to say when the request never reached a server at all. Nothing here
 * trusts the response shape at face value — a malformed payload becomes an
 * `invalid_response` error instead of rendering garbage.
 */

const DEFAULT_BASE_URL = 'http://localhost:3001'
const REQUEST_TIMEOUT_MS = 30_000

const CATEGORIES: readonly ChatCategory[] = [
  'feeding',
  'sleep',
  'crying',
  'hygiene',
  'development',
  'health',
  'general',
]
const SAFETY_LEVELS: readonly SafetyLevel[] = ['normal', 'caution', 'urgent']
const MODES: readonly ChatMode[] = ['ai', 'demo']

export interface ChatReply {
  mode: ChatMode
  reply: string
  suggestions: string[]
  category: ChatCategory
  safetyLevel: SafetyLevel
}

export interface ChatApiError {
  code: string
  message: string
  retryable: boolean
}

export type ChatResult = { ok: true; data: ChatReply } | { ok: false; error: ChatApiError }

export interface SendChatParams {
  message: string
  conversationHistory: ChatTurn[]
  babyProfile: BabyContext
}

function resolveBaseUrl(): string {
  const configured = import.meta.env.VITE_API_BASE_URL

  if (typeof configured === 'string' && configured.trim().length > 0) {
    return configured.trim().replace(/\/+$/, '')
  }

  return DEFAULT_BASE_URL
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null
}

/** Narrows an untrusted response body into a `ChatReply`, or reports why not. */
function parseSuccess(body: unknown): ChatReply | null {
  if (!isRecord(body) || body.success !== true) return null
  if (typeof body.reply !== 'string' || body.reply.trim().length === 0) return null

  const mode = body.mode
  const category = body.category
  const safetyLevel = body.safetyLevel

  const suggestions = Array.isArray(body.suggestions)
    ? body.suggestions.filter((item): item is string => typeof item === 'string')
    : []

  return {
    mode: MODES.includes(mode as ChatMode) ? (mode as ChatMode) : 'demo',
    reply: body.reply,
    suggestions,
    category: CATEGORIES.includes(category as ChatCategory)
      ? (category as ChatCategory)
      : 'general',
    safetyLevel: SAFETY_LEVELS.includes(safetyLevel as SafetyLevel)
      ? (safetyLevel as SafetyLevel)
      : 'normal',
  }
}

/** Reads the server's structured error, falling back to a safe generic one. */
function parseError(body: unknown, status: number): ChatApiError {
  if (isRecord(body) && isRecord(body.error)) {
    const { code, message, retryable } = body.error

    if (typeof code === 'string' && typeof message === 'string') {
      return {
        code,
        message,
        retryable: retryable === true || status >= 500 || status === 429,
      }
    }
  }

  return {
    code: 'server_error',
    message: 'Something went wrong on our side. Please try again in a moment.',
    retryable: status >= 500 || status === 429,
  }
}

export async function sendChatMessage(params: SendChatParams): Promise<ChatResult> {
  const controller = new AbortController()
  const timeout = window.setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS)

  let response: Response

  try {
    response = await fetch(`${resolveBaseUrl()}/api/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        message: params.message,
        conversationHistory: params.conversationHistory,
        babyProfile: params.babyProfile,
      }),
      signal: controller.signal,
    })
  } catch (error) {
    const timedOut = error instanceof DOMException && error.name === 'AbortError'

    return {
      ok: false,
      error: timedOut
        ? {
            code: 'timeout',
            message: 'Nurturely took too long to respond. Please try again.',
            retryable: true,
          }
        : {
            code: 'network',
            message: "I can't reach Nurturely right now. Check your connection and try again.",
            retryable: true,
          },
    }
  } finally {
    window.clearTimeout(timeout)
  }

  let body: unknown = null

  try {
    body = await response.json()
  } catch {
    body = null
  }

  if (!response.ok) {
    return { ok: false, error: parseError(body, response.status) }
  }

  const reply = parseSuccess(body)

  if (!reply) {
    return {
      ok: false,
      error: {
        code: 'invalid_response',
        message: "I couldn't understand that answer. Please try again.",
        retryable: true,
      },
    }
  }

  return { ok: true, data: reply }
}
