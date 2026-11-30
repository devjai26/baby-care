import { useEffect, useRef } from 'react'
import type { LucideIcon } from 'lucide-react'
import {
  AlertTriangle,
  ArrowLeft,
  Ban,
  Calendar,
  Clock,
  Lightbulb,
  Sparkles,
  Stethoscope,
} from 'lucide-react'

import { getCategory, getRelatedGuides } from '../../data/babyCareGuides'
import { BABY_CONTEXT, DEMO_PROFILE } from '../../data/demo'
import type { BabyCareGuide } from '../../types'
import { formatBabyAge } from '../../utils/date'
import { Button } from '../ui/Button'
import { cn } from '../ui/cn'
import { CareArtwork } from './CareArtwork'
import { CARE_PALETTE } from './carePalette'

interface GuideDetailViewProps {
  guide: BabyCareGuide
  onBack: () => void
  onOpenGuide: (id: string) => void
  onAskAssistant: (prompt: string) => void
}

function SectionTitle({
  icon: Icon,
  children,
  tone = 'text-ink',
}: {
  icon: LucideIcon
  children: string
  tone?: string
}) {
  return (
    <h2 className={cn('flex items-center gap-2 text-[15px] font-semibold', tone)}>
      <Icon size={17} className="shrink-0" />
      {children}
    </h2>
  )
}

/** A full-guide reading view, rendered in place of the library grid. */
export function GuideDetailView({
  guide,
  onBack,
  onOpenGuide,
  onAskAssistant,
}: GuideDetailViewProps) {
  const headingRef = useRef<HTMLHeadingElement>(null)
  const category = getCategory(guide.category)
  const palette = CARE_PALETTE[guide.category]
  const related = getRelatedGuides(guide)

  // Move focus to the guide title so keyboard and screen-reader users land in
  // the right place when a guide opens (the page handles the scroll).
  useEffect(() => {
    headingRef.current?.focus({ preventScroll: true })
  }, [guide.id])

  const askPrompt = `I just read the "${guide.title}" guide in Baby Care. Can you help me apply it to ${DEMO_PROFILE.babyName}, who is ${formatBabyAge(BABY_CONTEXT.ageInDays)}?`

  return (
    <div className="space-y-6">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-2 rounded-xl px-2 py-1.5 text-[13.5px] font-medium text-muted transition hover:bg-sage-soft/60 hover:text-ink"
      >
        <ArrowLeft size={16} />
        All guides
      </button>

      <article className="overflow-hidden rounded-3xl border border-line bg-surface shadow-soft">
        <CareArtwork
          icon={guide.icon}
          category={guide.category}
          guideId={guide.id}
          size="hero"
        />

        <div className="space-y-6 p-5 sm:p-7">
          <header className="space-y-3">
            <span className={cn('inline-block rounded-full px-2.5 py-1 text-[11px] font-semibold', palette.chip)}>
              {category.label}
            </span>
            <h1
              ref={headingRef}
              tabIndex={-1}
              className="text-2xl font-semibold tracking-tight text-ink outline-none sm:text-[28px]"
            >
              {guide.title}
            </h1>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[13px] text-muted">
              <span className="inline-flex items-center gap-1.5">
                <Calendar size={14} />
                {guide.ageRange}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock size={14} />
                {guide.readMinutes} min read
              </span>
            </div>
          </header>

          <div className="space-y-3">
            {guide.intro.map((paragraph) => (
              <p key={paragraph} className="text-[15px] leading-relaxed text-muted">
                {paragraph}
              </p>
            ))}
          </div>

          {guide.steps.length > 0 ? (
            <section className="space-y-3">
              <SectionTitle icon={Sparkles}>Step by step</SectionTitle>
              <ol className="space-y-3">
                {guide.steps.map((step, index) => (
                  <li
                    key={step.title}
                    className="flex gap-3 rounded-2xl border border-line bg-background/60 p-3.5"
                  >
                    <span
                      aria-hidden="true"
                      className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-primary text-[12px] font-semibold text-white"
                    >
                      {index + 1}
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[14px] font-semibold text-ink">{step.title}</span>
                      <span className="mt-0.5 block text-[13.5px] leading-relaxed text-muted">
                        {step.detail}
                      </span>
                    </span>
                  </li>
                ))}
              </ol>
            </section>
          ) : null}

          <section className="space-y-3 rounded-2xl border border-line bg-sage-soft/50 p-4">
            <SectionTitle icon={Lightbulb}>Tips that help</SectionTitle>
            <ul className="space-y-2">
              {guide.tips.map((tip) => (
                <li key={tip} className="flex gap-2.5 text-[13.5px] leading-relaxed text-ink">
                  <span aria-hidden="true" className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="space-y-3 rounded-2xl border border-urgent-ink/15 bg-urgent/50 p-4">
            <SectionTitle icon={Ban}>Things to avoid</SectionTitle>
            <ul className="space-y-2">
              {guide.avoid.map((item) => (
                <li key={item} className="flex gap-2.5 text-[13.5px] leading-relaxed text-ink">
                  <span aria-hidden="true" className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-urgent-ink" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section
            role="note"
            className="space-y-3 rounded-2xl border border-caution-ink/20 bg-caution p-4 text-caution-ink"
          >
            <SectionTitle icon={AlertTriangle} tone="text-caution-ink">
              Safety first
            </SectionTitle>
            <ul className="space-y-2">
              {guide.safety.map((item) => (
                <li key={item} className="flex gap-2.5 text-[13.5px] leading-relaxed">
                  <span aria-hidden="true" className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-caution-ink" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          {guide.whenToSeekHelp && guide.whenToSeekHelp.length > 0 ? (
            <section className="space-y-3 rounded-2xl border border-line bg-surface p-4 shadow-soft">
              <SectionTitle icon={Stethoscope}>When to seek medical advice</SectionTitle>
              <ul className="space-y-2">
                {guide.whenToSeekHelp.map((item) => (
                  <li key={item} className="flex gap-2.5 text-[13.5px] leading-relaxed text-ink">
                    <span aria-hidden="true" className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary-dark" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}
        </div>
      </article>

      <Button size="lg" onClick={() => onAskAssistant(askPrompt)} className="w-full sm:w-auto">
        <Sparkles size={17} />
        Ask Nurturely about this
      </Button>

      {related.length > 0 ? (
        <section className="space-y-3">
          <h2 className="px-1 text-[15px] font-semibold tracking-tight text-ink">Related guides</h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {related.map((entry) => (
              <button
                key={entry.id}
                type="button"
                onClick={() => onOpenGuide(entry.id)}
                aria-label={`Open related guide: ${entry.title}`}
                className="flex items-center gap-3 rounded-2xl border border-line bg-surface p-3 text-left shadow-soft transition hover:border-primary/30 hover:bg-sage-soft/40"
              >
                <CareArtwork
                  icon={entry.icon}
                  category={entry.category}
                  guideId={entry.id}
                  size="thumb"
                />
                <span className="min-w-0">
                  <span className="block text-[13.5px] font-semibold text-ink">{entry.title}</span>
                  <span className="mt-0.5 block text-[12.5px] leading-relaxed text-muted">
                    {getCategory(entry.category).label} · {entry.readMinutes} min read
                  </span>
                </span>
              </button>
            ))}
          </div>
        </section>
      ) : null}

      <p className="px-1 text-[12px] leading-relaxed text-muted">
        This guide is general education for parents, not medical advice, and it has not been
        reviewed by a clinician. Every baby is different — if you are worried about your baby,
        speak to your paediatrician or local health service.
      </p>
    </div>
  )
}
