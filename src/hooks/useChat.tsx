import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import type { ReactNode } from 'react'

import { BABY_CONTEXT } from '../data/demo'
import { sendChatMessage } from '../services/chatApi'
import type { ChatCategory, ChatMessage, ChatMode, ChatRole, ChatTurn, SafetyLevel } from '../types'

/**
 * Conversation state for Ask Nurturely.
 *
 * Lives above the route switch so a conversation — and any answer still in
 * flight — survives moving between screens. It also mirrors to `sessionStorage`
 * so a reload in the same tab keeps the thread. Stored data is treated as
 * untrusted and dropped silently if it does not match the expected shape.
 */

const STORAGE_KEY = 'nurturely.chat.v1'
const MAX_HISTORY_TURNS = 20

const ROLES: readonly ChatRole[] = ['user', 'assistant']
const SAFETY_LEVELS: readonly SafetyLevel[] = ['normal', 'caution', 'urgent']
const CATEGORIES: readonly ChatCategory[] = [
  'feeding',
  'sleep',
  'crying',
  'hygiene',
  'development',
  'health',
  'general',
]
const MODES: readonly ChatMode[] = ['ai', 'demo']

export type ChatStatus = 'idle' | 'loading' | 'error'

export interface ChatContextValue {
  messages: ChatMessage[]
  status: ChatStatus
  errorMessage: string | null
  /** True when the last question can be resent. */
  canRetry: boolean
  /** True while an answer is in flight. */
  isBusy: boolean
  sendMessage: (text: string) => void
  retry: () => void
  clearConversation: () => void
}

function createId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID()
  }

  return `msg-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`
}

function asStringArray(value: unknown): string[] | undefined {
  if (!Array.isArray(value)) return undefined

  const items = value.filter((item): item is string => typeof item === 'string')

  return items.length > 0 ? items : undefined
}

function parseStoredMessage(value: unknown): ChatMessage | null {
  if (typeof value !== 'object' || value === null) return null

  const record = value as Record<string, unknown>
  const { role, content, id, createdAt } = record

  if (typeof role !== 'string' || !ROLES.includes(role as ChatRole)) return null
  if (typeof content !== 'string' || content.trim().length === 0) return null
  if (typeof id !== 'string' || id.length === 0) return null
  if (typeof createdAt !== 'string' || createdAt.length === 0) return null

  const message: ChatMessage = { id, role: role as ChatRole, content, createdAt }

  const { category, safetyLevel, mode } = record
  const suggestions = asStringArray(record.suggestions)

  if (typeof category === 'string' && CATEGORIES.includes(category as ChatCategory)) {
    message.category = category as ChatCategory
  }
  if (typeof safetyLevel === 'string' && SAFETY_LEVELS.includes(safetyLevel as SafetyLevel)) {
    message.safetyLevel = safetyLevel as SafetyLevel
  }
  if (typeof mode === 'string' && MODES.includes(mode as ChatMode)) {
    message.mode = mode as ChatMode
  }
  if (suggestions) message.suggestions = suggestions

  return message
}

function loadStoredMessages(): ChatMessage[] {
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY)
    if (!raw) return []

    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []

    return parsed
      .map(parseStoredMessage)
      .filter((message): message is ChatMessage => message !== null)
  } catch {
    return []
  }
}

function toTurn(message: ChatMessage): ChatTurn {
  return { role: message.role, content: message.content }
}

const ChatContext = createContext<ChatContextValue | null>(null)

export function ChatProvider({ children }: { children: ReactNode }) {
  const [messages, setMessages] = useState<ChatMessage[]>(loadStoredMessages)
  const [status, setStatus] = useState<ChatStatus>('idle')
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  const messagesRef = useRef(messages)
  messagesRef.current = messages

  const inFlightRef = useRef(false)
  /** Last unanswered request, kept so Retry can replay it without duplicating. */
  const lastAttemptRef = useRef<{ text: string; history: ChatTurn[] } | null>(null)

  useEffect(() => {
    try {
      window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(messages))
    } catch {
      // Storage can be unavailable (private mode, quota). The chat still works.
    }
  }, [messages])

  const requestReply = useCallback(async (text: string, history: ChatTurn[]) => {
    if (inFlightRef.current) return

    inFlightRef.current = true
    setStatus('loading')
    setErrorMessage(null)

    const result = await sendChatMessage({
      message: text,
      conversationHistory: history,
      babyProfile: BABY_CONTEXT,
    })

    inFlightRef.current = false

    if (result.ok) {
      const { data } = result
      setMessages((current) => [
        ...current,
        {
          id: createId(),
          role: 'assistant',
          content: data.reply,
          createdAt: new Date().toISOString(),
          category: data.category,
          safetyLevel: data.safetyLevel,
          mode: data.mode,
          suggestions: data.suggestions,
        },
      ])
      lastAttemptRef.current = null
      setStatus('idle')
      return
    }

    // The user turn stays in place so Retry can resend it.
    setStatus('error')
    setErrorMessage(result.error.message)
  }, [])

  const sendMessage = useCallback(
    (raw: string) => {
      const text = raw.trim()
      if (text.length === 0 || inFlightRef.current) return

      const history = messagesRef.current.slice(-MAX_HISTORY_TURNS).map(toTurn)
      lastAttemptRef.current = { text, history }
      setStatus('idle')
      setErrorMessage(null)

      setMessages((current) => [
        ...current,
        { id: createId(), role: 'user', content: text, createdAt: new Date().toISOString() },
      ])

      void requestReply(text, history)
    },
    [requestReply],
  )

  const retry = useCallback(() => {
    const attempt = lastAttemptRef.current
    if (!attempt) return

    void requestReply(attempt.text, attempt.history)
  }, [requestReply])

  const clearConversation = useCallback(() => {
    lastAttemptRef.current = null
    setMessages([])
    setStatus('idle')
    setErrorMessage(null)

    try {
      window.sessionStorage.removeItem(STORAGE_KEY)
    } catch {
      // Nothing to clean up.
    }
  }, [])

  const value = useMemo<ChatContextValue>(
    () => ({
      messages,
      status,
      errorMessage,
      canRetry: status === 'error' && lastAttemptRef.current !== null,
      isBusy: status === 'loading',
      sendMessage,
      retry,
      clearConversation,
    }),
    [messages, status, errorMessage, sendMessage, retry, clearConversation],
  )

  return <ChatContext.Provider value={value}>{children}</ChatContext.Provider>
}

export function useChat(): ChatContextValue {
  const context = useContext(ChatContext)

  if (!context) {
    throw new Error('useChat must be used within a <ChatProvider>')
  }

  return context
}
