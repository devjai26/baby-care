import type { Request, Response } from 'express'

import { selectDemoAnswer } from '../data/demo-responses.js'
import { chatRequestSchema } from '../schemas/chat.schema.js'
import type { ChatErrorResponse, ChatSuccessResponse } from '../schemas/chat.schema.js'
import { AiServiceError, generateChatReply, isAiConfigured } from '../services/ai.service.js'
import { assessSafety, maxSafetyLevel } from '../utils/safety.js'
import type { AiServiceErrorCode } from '../services/ai.service.js'

/**
 * `POST /api/chat`
 *
 * Validates the request, runs the local safety check, then either asks the AI
 * provider or answers from the curated demo library. Client-facing error text
 * is always human-readable — provider details stay in the server logs.
 */

function sendError(
  res: Response,
  status: number,
  code: string,
  message: string,
  retryable: boolean,
): void {
  const body: ChatErrorResponse = { success: false, error: { code, message, retryable } }

  res.status(status).json(body)
}

interface AiErrorMapping {
  status: number
  message: string
  retryable: boolean
}

const AI_ERROR_MAP: Record<AiServiceErrorCode, AiErrorMapping> = {
  not_configured: {
    status: 503,
    message: 'The assistant is not available right now.',
    retryable: false,
  },
  timeout: {
    status: 504,
    message: 'That took a little too long. Please try again.',
    retryable: true,
  },
  rate_limit: {
    status: 429,
    message: 'Too many questions at once. Please wait a moment and try again.',
    retryable: true,
  },
  provider: {
    status: 502,
    message: 'The assistant is unavailable right now. Please try again in a moment.',
    retryable: true,
  },
  malformed: {
    status: 502,
    message: 'The assistant sent an answer we could not read. Please try again.',
    retryable: true,
  },
}

export async function postChat(req: Request, res: Response): Promise<void> {
  const parsed = chatRequestSchema.safeParse(req.body)

  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0]

    sendError(
      res,
      400,
      'invalid_request',
      firstIssue?.message ?? 'That request could not be understood.',
      false,
    )
    return
  }

  const { message, conversationHistory, babyProfile } = parsed.data

  const babyContext = {
    name: babyProfile?.name,
    ageInDays: babyProfile?.ageInDays,
    feedingMethod: babyProfile?.feedingMethod,
    preferredLanguage: babyProfile?.preferredLanguage,
  }

  // Local check first: it decides the floor for how seriously we treat the message.
  const detectorLevel = assessSafety(message, { ageInDays: babyProfile?.ageInDays }).level
  const isUrgent = detectorLevel === 'urgent'

  if (!isAiConfigured()) {
    const demo = selectDemoAnswer({
      message,
      history: conversationHistory,
      isUrgent,
      isCaution: detectorLevel === 'caution',
    })

    const body: ChatSuccessResponse = {
      success: true,
      mode: 'demo',
      reply: demo.reply,
      suggestions: demo.suggestions,
      category: demo.category,
      safetyLevel: detectorLevel,
    }

    res.json(body)
    return
  }

  try {
    const ai = await generateChatReply({
      message,
      history: conversationHistory,
      babyContext,
      detectorLevel,
    })

    const safetyLevel = maxSafetyLevel(detectorLevel, ai.safetyLevel)

    const body: ChatSuccessResponse = {
      success: true,
      mode: 'ai',
      reply: ai.reply,
      // An urgent answer should escalate, not steer the parent to another topic.
      suggestions: safetyLevel === 'urgent' ? [] : ai.suggestions,
      category: ai.category,
      safetyLevel,
    }

    res.json(body)
  } catch (error) {
    const code: AiServiceErrorCode = error instanceof AiServiceError ? error.code : 'provider'

    if (code === 'not_configured') {
      const demo = selectDemoAnswer({
        message,
        history: conversationHistory,
        isUrgent,
        isCaution: detectorLevel === 'caution',
      })

      res.json({
        success: true,
        mode: 'demo',
        reply: demo.reply,
        suggestions: demo.suggestions,
        category: demo.category,
        safetyLevel: detectorLevel,
      } satisfies ChatSuccessResponse)
      return
    }

    const mapping = AI_ERROR_MAP[code]

    console.error(`[chat] AI request failed with code "${code}"`)
    sendError(res, mapping.status, code, mapping.message, mapping.retryable)
  }
}
