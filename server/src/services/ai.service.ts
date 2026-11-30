import OpenAI, { APIConnectionTimeoutError, APIError } from 'openai'

import { env } from '../config/env.js'
import { buildConversationMessages } from '../prompts/parenting-system.js'
import type { BabyPromptContext } from '../prompts/parenting-system.js'
import { aiReplySchema } from '../schemas/chat.schema.js'
import type { ChatCategory, ChatMessage, SafetyLevel } from '../schemas/chat.schema.js'

/**
 * Thin wrapper around the OpenAI SDK.
 *
 * Route and controller code never touches the SDK directly — they only see the
 * `generateChatReply` contract and a typed `AiServiceError`.
 */

export type AiServiceErrorCode =
  | 'not_configured'
  | 'timeout'
  | 'rate_limit'
  | 'provider'
  | 'malformed'

const ERROR_MESSAGES: Record<AiServiceErrorCode, string> = {
  not_configured: 'No AI provider is configured on the server.',
  timeout: 'The AI provider took too long to respond.',
  rate_limit: 'The AI provider is rate limiting requests right now.',
  provider: 'The AI provider could not complete the request.',
  malformed: 'The AI provider returned a response we could not use.',
}

export class AiServiceError extends Error {
  readonly code: AiServiceErrorCode

  constructor(code: AiServiceErrorCode) {
    super(ERROR_MESSAGES[code])
    this.name = 'AiServiceError'
    this.code = code
  }
}

export interface AiReply {
  reply: string
  suggestions: string[]
  category: ChatCategory
  safetyLevel: SafetyLevel
}

export interface GenerateReplyParams {
  message: string
  history: ChatMessage[]
  babyContext: BabyPromptContext
  detectorLevel: SafetyLevel
}

let client: OpenAI | null = null

function getClient(): OpenAI | null {
  if (!env.openAiApiKey) return null

  if (!client) {
    client = new OpenAI({
      apiKey: env.openAiApiKey,
      timeout: env.requestTimeoutMs,
      maxRetries: 1,
    })
  }

  return client
}

export function isAiConfigured(): boolean {
  return env.openAiApiKey !== null
}

function toAiServiceError(error: unknown): AiServiceError {
  if (error instanceof APIConnectionTimeoutError) return new AiServiceError('timeout')

  if (error instanceof APIError) {
    if (error.status === 429) return new AiServiceError('rate_limit')

    // Never surface the provider's own message: it can echo headers or keys.
    return new AiServiceError('provider')
  }

  if (error instanceof Error && error.name === 'AbortError') return new AiServiceError('timeout')

  return new AiServiceError('provider')
}

export async function generateChatReply(params: GenerateReplyParams): Promise<AiReply> {
  const openai = getClient()

  if (!openai) throw new AiServiceError('not_configured')

  const messages = buildConversationMessages({
    babyContext: params.babyContext,
    history: params.history,
    message: params.message,
    detectorLevel: params.detectorLevel,
  })

  let content: string | null | undefined

  try {
    const completion = await openai.chat.completions.create({
      model: env.openAiModel,
      messages,
      temperature: 0.5,
      max_completion_tokens: 800,
      response_format: { type: 'json_object' },
    })

    content = completion.choices[0]?.message?.content
  } catch (error) {
    throw toAiServiceError(error)
  }

  if (typeof content !== 'string' || content.trim().length === 0) {
    throw new AiServiceError('malformed')
  }

  let payload: unknown

  try {
    payload = JSON.parse(content)
  } catch {
    throw new AiServiceError('malformed')
  }

  const parsed = aiReplySchema.safeParse(payload)

  if (!parsed.success) throw new AiServiceError('malformed')

  return {
    reply: parsed.data.reply,
    suggestions: parsed.data.suggestions.slice(0, 3),
    category: parsed.data.category,
    safetyLevel: parsed.data.safetyLevel,
  }
}
