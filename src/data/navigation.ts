import { Activity, Baby, BellRing, House, Sparkles } from 'lucide-react'

import type { NavItem, RouteKey } from '../types'

/** Single source of truth for both the desktop sidebar and the mobile bottom bar. */
export const NAV_ITEMS: NavItem[] = [
  {
    key: 'home',
    label: 'Home',
    shortLabel: 'Home',
    description: 'Your daily snapshot of Aarav, at a glance.',
    icon: House,
  },
  {
    key: 'assistant',
    label: 'Ask Nurturely',
    shortLabel: 'Ask',
    description:
      'A calm place to ask the questions that come up at 3am — feeding, sleep, crying, and everything in between.',
    icon: Sparkles,
  },
  {
    key: 'care',
    label: 'Baby Care',
    shortLabel: 'Care',
    description:
      'Short, trustworthy guides written for real life — burping, bathing, soothing, and developmental milestones.',
    icon: Baby,
  },
  {
    key: 'tracker',
    label: 'Tracker',
    shortLabel: 'Tracker',
    description:
      'Follow feedings, sleep and diapers over time so patterns become visible instead of overwhelming.',
    icon: Activity,
  },
  {
    key: 'reminders',
    label: 'Reminders',
    shortLabel: 'Reminders',
    description:
      'Gentle nudges for feeding windows, vaccination schedules and check-ups — never noisy, never missed.',
    icon: BellRing,
  },
]

export const DEFAULT_ROUTE: RouteKey = 'home'

export function getNavItem(key: RouteKey): NavItem {
  const item = NAV_ITEMS.find((entry) => entry.key === key)

  if (!item) {
    throw new Error(`Unknown route: ${key}`)
  }

  return item
}
