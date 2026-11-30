import cors from 'cors'
import express from 'express'
import type { Express } from 'express'

import { env } from './config/env.js'
import { errorHandler, notFoundHandler } from './middleware/error-handler.js'
import { chatRouter } from './routes/chat.routes.js'
import { isAiConfigured } from './services/ai.service.js'

export function createApp(): Express {
  const app = express()

  app.disable('x-powered-by')

  app.use(
    cors({
      origin: env.clientOrigins,
      methods: ['GET', 'POST', 'OPTIONS'],
      allowedHeaders: ['Content-Type'],
    }),
  )

  app.use(express.json({ limit: '64kb' }))

  app.get('/health', (_req, res) => {
    const aiEnabled = isAiConfigured()

    res.json({
      status: 'ok',
      mode: aiEnabled ? 'ai' : 'demo',
      model: aiEnabled ? env.openAiModel : null,
      uptimeSeconds: Math.round(process.uptime()),
    })
  })

  app.use('/api/chat', chatRouter)

  app.use(notFoundHandler)
  app.use(errorHandler)

  return app
}
