import path from 'node:path'
import { fileURLToPath } from 'node:url'

import { config as loadEnvFile } from 'dotenv'

/**
 * Environment configuration for the Nurturely backend.
 *
 * The API key is read here and nowhere else. It is never logged and never
 * returned to the client.
 */

const moduleDir = path.dirname(fileURLToPath(import.meta.url))
// `src/config` while developing, `dist/config` after a build — both resolve to `server/`.
const serverRoot = path.resolve(moduleDir, '..', '..')

loadEnvFile({ path: path.join(serverRoot, '.env'), quiet: true })

export const DEFAULT_MODEL = 'gpt-4o-mini'
export const DEFAULT_PORT = 3001
/** Listen on every interface so the API is reachable from inside a container. */
export const DEFAULT_HOST = '0.0.0.0'
export const DEFAULT_CLIENT_ORIGIN = 'http://localhost:5173'
/** Hard ceiling for a single provider request, in milliseconds. */
export const REQUEST_TIMEOUT_MS = 25_000

function readString(key: string): string | null {
  const raw = process.env[key]

  if (typeof raw !== 'string') return null

  const trimmed = raw.trim()

  return trimmed.length > 0 ? trimmed : null
}

function readPort(): number {
  const raw = readString('PORT')

  if (!raw) return DEFAULT_PORT

  const parsed = Number.parseInt(raw, 10)

  return Number.isInteger(parsed) && parsed > 0 && parsed < 65_536 ? parsed : DEFAULT_PORT
}

function readClientOrigins(): string[] {
  const origins = (readString('CLIENT_ORIGIN') ?? DEFAULT_CLIENT_ORIGIN)
    .split(',')
    .map((value) => value.trim())
    .filter((value) => value.length > 0)

  return origins.length > 0 ? origins : [DEFAULT_CLIENT_ORIGIN]
}

const openAiApiKey = readString('OPENAI_API_KEY')

export const env = {
  nodeEnv: readString('NODE_ENV') ?? 'development',
  port: readPort(),
  host: readString('HOST') ?? DEFAULT_HOST,
  openAiApiKey,
  openAiModel: readString('OPENAI_MODEL') ?? DEFAULT_MODEL,
  clientOrigins: readClientOrigins(),
  requestTimeoutMs: REQUEST_TIMEOUT_MS,
  /** With no key configured the API answers from a curated demo library. */
  isDemoMode: openAiApiKey === null,
} as const

export type Env = typeof env
