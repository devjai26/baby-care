import {
  Baby,
  BedDouble,
  BookOpen,
  Clock,
  Droplets,
  Milk,
  Moon,
  Syringe,
  UtensilsCrossed,
  Wind,
} from 'lucide-react'

import type {
  ActivityEntry,
  BabyContext,
  OverviewStat,
  ParentProfile,
  QuickAction,
  Reminder,
  SuggestedQuestion,
} from '../types'

/**
 * Seeded demo content.
 *
 * Nothing here is live data — it exists so the dashboard can be reviewed as a
 * realistic product surface. Swap point for real account data later.
 */

export const DEMO_PROFILE: ParentProfile = {
  parentName: 'Priya',
  babyName: 'Aarav',
  babyAgeInDays: 18,
  preferredLanguage: 'Hinglish',
}

/**
 * The baby details sent to the assistant with every question.
 *
 * Deliberately a single object: when real accounts arrive, only this needs to
 * be replaced with profile state.
 */
export const BABY_CONTEXT: BabyContext = {
  name: DEMO_PROFILE.babyName,
  ageInDays: DEMO_PROFILE.babyAgeInDays,
  feedingMethod: 'Breastfed',
  preferredLanguage: DEMO_PROFILE.preferredLanguage,
}

export const ASSISTANT_WELCOME =
  "I'm here with you. Ask me anything about Aarav — I'll keep it simple and judgement-free."

/** Openers shown on Home and in the assistant's welcome state. */
export const SUGGESTED_QUESTIONS: SuggestedQuestion[] = [
  { key: 'crying', text: 'My baby is crying. What should I do?' },
  { key: 'burp', text: 'How do I burp my baby?' },
  { key: 'sleep', text: 'How can I help my baby sleep?' },
  { key: 'feeding-enough', text: 'How do I know if my baby is feeding enough?' },
]

export const QUICK_ACTIONS: QuickAction[] = [
  {
    key: 'feeding',
    label: 'Log a feeding',
    description: 'Time, side & duration',
    icon: UtensilsCrossed,
    tone: 'sage',
    toast: 'Opening Tracker — log the feeding there.',
    navigateTo: 'tracker',
  },
  {
    key: 'sleep',
    label: 'Track sleep',
    description: 'Naps & night sleep',
    icon: Moon,
    tone: 'lavender',
    toast: 'Opening Tracker — log the sleep there.',
    navigateTo: 'tracker',
  },
  {
    key: 'diaper',
    label: 'Diaper change',
    description: 'Wet, soiled & notes',
    icon: Droplets,
    tone: 'sky',
    toast: 'Opening Tracker — log the change there.',
    navigateTo: 'tracker',
  },
  {
    key: 'guides',
    label: 'Baby care guides',
    description: 'Short, practical reads',
    icon: BookOpen,
    tone: 'peach',
    toast: 'Opening Baby Care — full guides are coming soon.',
    navigateTo: 'care',
  },
]

export const TODAY_OVERVIEW: OverviewStat[] = [
  {
    key: 'feedings',
    label: 'Feedings',
    value: '6',
    hint: 'today',
    icon: Milk,
    tone: 'sage',
  },
  {
    key: 'sleep',
    label: 'Sleep',
    value: '8h 20m',
    hint: 'across 4 naps',
    icon: BedDouble,
    tone: 'lavender',
  },
  {
    key: 'diapers',
    label: 'Diapers',
    value: '5',
    hint: '4 wet · 1 soiled',
    icon: Droplets,
    tone: 'sky',
  },
]

export const UPCOMING_REMINDERS: Reminder[] = [
  {
    key: 'feeding-checkin',
    title: 'Next feeding check-in',
    detail: 'Aarav fed about 2 hours ago',
    time: 'in ~45 min',
    status: 'upcoming',
    icon: Clock,
    tone: 'sage',
  },
  {
    key: 'vaccination',
    title: 'Vaccination planning',
    detail: 'First paediatric visit · Day 25 — BCG & Hep B due',
    time: '7 days away',
    status: 'planned',
    icon: Syringe,
    tone: 'peach',
  },
]

export const RECENT_ACTIVITY: ActivityEntry[] = [
  {
    key: 'a1',
    title: 'Diaper change',
    detail: 'Wet · no rash',
    time: '2:20 PM',
    icon: Droplets,
    tone: 'sky',
  },
  {
    key: 'a2',
    title: 'Tummy time',
    detail: '6 minutes, happy throughout',
    time: '1:05 PM',
    icon: Baby,
    tone: 'sand',
  },
  {
    key: 'a3',
    title: 'Feeding + burping',
    detail: 'Left side · 18 min · burped well',
    time: '11:30 AM',
    icon: Wind,
    tone: 'sage',
  },
  {
    key: 'a4',
    title: 'Morning nap',
    detail: '55 minutes',
    time: '9:00 AM',
    icon: Moon,
    tone: 'lavender',
  },
  {
    key: 'a5',
    title: 'Woke up & fed',
    detail: 'Right side · 20 min',
    time: '6:40 AM',
    icon: Milk,
    tone: 'sage',
  },
]
