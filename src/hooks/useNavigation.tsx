import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'

import { DEFAULT_ROUTE } from '../data/navigation'
import type { RouteKey } from '../types'

interface NavigationContextValue {
  route: RouteKey
  navigate: (route: RouteKey) => void
  /**
   * A question handed over from another screen (e.g. a Home suggestion chip).
   * Cleared by the assistant once it has been sent.
   */
  pendingPrompt: string | null
  /** Navigates to Ask Nurturely and queues a question to send on arrival. */
  askAssistant: (prompt: string) => void
  consumePendingPrompt: () => void
}

const NavigationContext = createContext<NavigationContextValue | null>(null)

export function NavigationProvider({ children }: { children: ReactNode }) {
  const [route, setRoute] = useState<RouteKey>(DEFAULT_ROUTE)
  const [pendingPrompt, setPendingPrompt] = useState<string | null>(null)

  const navigate = useCallback((next: RouteKey) => {
    setRoute(next)
  }, [])

  const askAssistant = useCallback((prompt: string) => {
    const trimmed = prompt.trim()
    if (trimmed.length > 0) setPendingPrompt(trimmed)
    setRoute('assistant')
  }, [])

  const consumePendingPrompt = useCallback(() => {
    setPendingPrompt(null)
  }, [])

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [route])

  const value = useMemo<NavigationContextValue>(
    () => ({ route, navigate, pendingPrompt, askAssistant, consumePendingPrompt }),
    [route, navigate, pendingPrompt, askAssistant, consumePendingPrompt],
  )

  return <NavigationContext.Provider value={value}>{children}</NavigationContext.Provider>
}

export function useNavigation(): NavigationContextValue {
  const context = useContext(NavigationContext)

  if (!context) {
    throw new Error('useNavigation must be used within a <NavigationProvider>')
  }

  return context
}
