import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import {
  BookOpen,
  Calendar,
  ChevronRight,
  Clock,
  RotateCcw,
  Search,
  ShieldCheck,
  X,
} from 'lucide-react'

import { CareArtwork } from '../components/care/CareArtwork'
import { GuideCard } from '../components/care/GuideCard'
import { GuideDetailView } from '../components/care/GuideDetailView'
import { CARE_PALETTE } from '../components/care/carePalette'
import { Button } from '../components/ui/Button'
import { SectionHeading } from '../components/ui/SectionHeading'
import { cn } from '../components/ui/cn'
import {
  BABY_CARE_CATEGORIES,
  BABY_CARE_GUIDES,
  FEATURED_GUIDE_ID,
  getCategory,
  getGuide,
} from '../data/babyCareGuides'
import { useNavigation } from '../hooks/useNavigation'
import type { BabyCareCategoryKey } from '../types'

type CategoryFilter = BabyCareCategoryKey | 'all'

function FilterChip({
  active,
  onClick,
  children,
}: {
  active: boolean
  onClick: () => void
  children: ReactNode
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        'shrink-0 rounded-full border px-3.5 py-2 text-[13px] font-medium transition',
        active
          ? 'border-primary bg-primary text-white shadow-soft'
          : 'border-line bg-surface text-muted hover:border-primary/35 hover:text-ink',
      )}
    >
      {children}
    </button>
  )
}

function EmptyState({ query, onReset }: { query: string; onReset: () => void }) {
  const trimmed = query.trim()

  return (
    <div className="flex flex-col items-center gap-3 rounded-3xl border border-dashed border-line bg-surface px-6 py-12 text-center">
      <span className="grid h-12 w-12 place-items-center rounded-2xl bg-sand text-sand-ink">
        <Search size={22} />
      </span>
      <h3 className="text-[15px] font-semibold text-ink">
        {trimmed ? `No guides match “${trimmed}”` : 'No guides match these filters'}
      </h3>
      <p className="max-w-sm text-[13.5px] leading-relaxed text-muted">
        Try a different word, or clear the filters to see the whole library.
      </p>
      <Button variant="secondary" onClick={onReset}>
        <RotateCcw size={15} />
        Reset filters
      </Button>
    </div>
  )
}

export function BabyCarePage() {
  const { askAssistant } = useNavigation()
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<CategoryFilter>('all')
  const [activeGuideId, setActiveGuideId] = useState<string | null>(null)

  const restoreScrollRef = useRef(0)
  const shouldRestoreRef = useRef(false)

  const activeGuide = activeGuideId ? getGuide(activeGuideId) : undefined

  const openGuide = useCallback(
    (id: string) => {
      if (activeGuideId === null) restoreScrollRef.current = window.scrollY
      setActiveGuideId(id)
    },
    [activeGuideId],
  )

  const closeGuide = useCallback(() => {
    shouldRestoreRef.current = true
    setActiveGuideId(null)
  }, [])

  // Jump to the top when a guide opens, and restore the previous position on close.
  useEffect(() => {
    if (activeGuideId !== null) {
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }

    if (shouldRestoreRef.current) {
      shouldRestoreRef.current = false
      window.scrollTo({ top: restoreScrollRef.current })
    }
  }, [activeGuideId, restoreScrollRef, shouldRestoreRef])

  // Escape closes an open guide.
  useEffect(() => {
    if (activeGuideId === null) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeGuide()
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [activeGuideId, closeGuide])

  const trimmedQuery = query.trim()
  const isFiltered = category !== 'all' || trimmedQuery.length > 0

  const filtered = useMemo(() => {
    const needle = trimmedQuery.toLowerCase()

    return BABY_CARE_GUIDES.filter((guide) => {
      if (category !== 'all' && guide.category !== category) return false
      if (needle.length === 0) return true

      const haystack = [
        guide.title,
        getCategory(guide.category).label,
        guide.summary,
        ...guide.keywords,
        ...guide.intro,
      ]
        .join(' ')
        .toLowerCase()

      return haystack.includes(needle)
    })
  }, [category, trimmedQuery])

  const resetFilters = useCallback(() => {
    setQuery('')
    setCategory('all')
  }, [])

  const featured = getGuide(FEATURED_GUIDE_ID)
  const showFeatured = !isFiltered && featured !== undefined

  if (activeGuide) {
    return (
      <GuideDetailView
        guide={activeGuide}
        onBack={closeGuide}
        onOpenGuide={openGuide}
        onAskAssistant={askAssistant}
      />
    )
  }

  return (
    <div className="space-y-8">
      <header className="rounded-3xl border border-line bg-surface p-5 shadow-soft sm:p-7">
        <div className="flex items-start gap-4">
          <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-peach text-peach-ink">
            <BookOpen size={26} strokeWidth={1.9} />
          </span>
          <div className="min-w-0">
            <h1 className="text-2xl font-semibold tracking-tight text-ink sm:text-[26px]">
              Baby Care
            </h1>
            <p className="mt-2 max-w-xl text-[15px] leading-relaxed text-muted">
              Short, practical guides for everyday baby care — burping, sleep, bathing and more,
              written in plain language for the moments you need them most.
            </p>
            <p className="mt-2 text-[13px] font-medium text-primary-dark">
              Small steps make confident parents.
            </p>
          </div>
        </div>
      </header>

      <section className="space-y-4">
        <div className="relative">
          <Search
            size={17}
            className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-muted"
          />
          <input
            type="text"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search guides — burping, sleep, bathing…"
            aria-label="Search baby care guides"
            className="h-12 w-full rounded-2xl border border-line bg-surface pr-11 pl-10 text-[14.5px] text-ink shadow-soft outline-none transition placeholder:text-muted/80 focus:border-primary/40"
          />
          {query.length > 0 ? (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search"
              className="absolute top-1/2 right-2.5 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full text-muted transition hover:bg-sage-soft/70 hover:text-ink"
            >
              <X size={16} />
            </button>
          ) : null}
        </div>

        <div
          role="group"
          aria-label="Filter guides by category"
          className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1"
        >
          <FilterChip active={category === 'all'} onClick={() => setCategory('all')}>
            All
          </FilterChip>
          {BABY_CARE_CATEGORIES.map((entry) => (
            <FilterChip
              key={entry.key}
              active={category === entry.key}
              onClick={() => setCategory(entry.key)}
            >
              {entry.label}
            </FilterChip>
          ))}
        </div>

        <div className="flex items-center justify-between gap-3 px-1">
          <p className="text-[13px] text-muted">
            {filtered.length} {filtered.length === 1 ? 'guide' : 'guides'}
          </p>
          {isFiltered ? (
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1.5 text-[13px] font-medium text-primary-dark transition hover:underline"
            >
              <RotateCcw size={14} />
              Reset filters
            </button>
          ) : null}
        </div>
      </section>

      {showFeatured && featured ? (
        <section>
          <SectionHeading title="Start here" description="A good first read for the early weeks." />
          <button
            type="button"
            onClick={() => openGuide(featured.id)}
            aria-label={`Open guide: ${featured.title}`}
            className="group block w-full overflow-hidden rounded-3xl border border-line bg-surface text-left shadow-soft transition hover:border-primary/30 hover:shadow-lift"
          >
            <CareArtwork
              icon={featured.icon}
              category={featured.category}
              guideId={featured.id}
              size="hero"
            />
            <div className="space-y-3 p-5 sm:p-6">
              <span
                className={cn(
                  'inline-block rounded-full px-2.5 py-1 text-[11px] font-semibold',
                  CARE_PALETTE[featured.category].chip,
                )}
              >
                Featured · {getCategory(featured.category).label}
              </span>
              <h3 className="text-xl font-semibold tracking-tight text-ink sm:text-[22px]">
                {featured.title}
              </h3>
              <p className="max-w-2xl text-[14px] leading-relaxed text-muted">{featured.summary}</p>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[12.5px] text-muted">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar size={13} />
                  {featured.ageRange}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock size={13} />
                  {featured.readMinutes} min read
                </span>
              </div>
              <span className="inline-flex items-center gap-1.5 pt-1 text-[13.5px] font-medium text-primary-dark">
                Read the guide
                <ChevronRight size={14} className="transition group-hover:translate-x-0.5" />
              </span>
            </div>
          </button>
        </section>
      ) : null}

      <section>
        <SectionHeading
          title={isFiltered ? 'Matching guides' : 'All guides'}
          description={isFiltered ? 'Filtered by your search and category.' : 'Every guide in the library.'}
          badge={isFiltered ? undefined : `${BABY_CARE_GUIDES.length} guides`}
        />
        {filtered.length > 0 ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((guide) => (
              <GuideCard key={guide.id} guide={guide} onOpen={openGuide} />
            ))}
          </div>
        ) : (
          <EmptyState query={query} onReset={resetFilters} />
        )}
      </section>

      <p className="flex items-start gap-2.5 rounded-2xl border border-line bg-surface px-4 py-3.5 text-[12.5px] leading-relaxed text-muted shadow-soft">
        <ShieldCheck size={17} className="mt-px shrink-0 text-primary" />
        <span>
          These guides are general education for parents, not medical advice, and they have not been
          reviewed by a clinician. They are not a substitute for professional care — if you are
          worried about your baby, contact your paediatrician or local health service.
        </span>
      </p>
    </div>
  )
}
