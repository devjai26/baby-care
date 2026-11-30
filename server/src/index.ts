import { createApp } from './app.js'
import { env } from './config/env.js'
import { isAiConfigured } from './services/ai.service.js'

const app = createApp()

const server = app.listen(env.port, env.host, () => {
  const mode = isAiConfigured()
    ? `live AI (model: ${env.openAiModel})`
    : 'demo mode — no OPENAI_API_KEY set, curated answers only'

  console.log(`[nurturely] API listening on http://${env.host}:${env.port}`)
  console.log(`[nurturely] Answer mode: ${mode}`)
  console.log(`[nurturely] Allowed origins: ${env.clientOrigins.join(', ')}`)
})

function shutdown(signal: string): void {
  console.log(`[nurturely] ${signal} received — shutting down.`)

  server.close(() => {
    process.exit(0)
  })
}

process.on('SIGINT', () => shutdown('SIGINT'))
process.on('SIGTERM', () => shutdown('SIGTERM'))
