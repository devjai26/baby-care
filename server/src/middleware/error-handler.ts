import type { ErrorRequestHandler, RequestHandler } from 'express'

import type { ChatErrorResponse } from '../schemas/chat.schema.js'

/** Anything that is not a registered route. */
export const notFoundHandler: RequestHandler = (_req, res) => {
  const body: ChatErrorResponse = {
    success: false,
    error: { code: 'not_found', message: 'That endpoint does not exist.', retryable: false },
  }

  res.status(404).json(body)
}

interface HttpishError {
  status?: number
  statusCode?: number
  type?: string
}

/**
 * Final error handler. Bodies of parse and size errors are described in plain
 * language; anything else is logged server-side and reported generically so no
 * stack traces, provider payloads or credentials reach the client.
 */
export const errorHandler: ErrorRequestHandler = (error, _req, res, _next) => {
  const httpish = error as HttpishError
  const status = httpish?.status ?? httpish?.statusCode

  if (status === 400 || httpish?.type === 'entity.parse.failed') {
    res.status(400).json({
      success: false,
      error: {
        code: 'invalid_request',
        message: 'We could not read that request. Please try again.',
        retryable: false,
      },
    } satisfies ChatErrorResponse)
    return
  }

  if (status === 413 || httpish?.type === 'entity.too.large') {
    res.status(413).json({
      success: false,
      error: {
        code: 'payload_too_large',
        message: 'That message is too long to send.',
        retryable: false,
      },
    } satisfies ChatErrorResponse)
    return
  }

  console.error(
    '[server] Unhandled error:',
    error instanceof Error ? error.message : String(error),
  )

  res.status(500).json({
    success: false,
    error: {
      code: 'server_error',
      message: 'Something went wrong on our side. Please try again.',
      retryable: true,
    },
  } satisfies ChatErrorResponse)
}
