import { useMemo, useState } from 'react'
import { Activity, Baby, ChevronLeft, ChevronRight, Plus, RotateCcw } from 'lucide-react'

import { AddActivitySheet } from '../components/tracker/AddActivitySheet'
import { TrackerQuickAdd } from '../components/tracker/TrackerQuickAdd'
import { TrackerSummary } from '../components/tracker/TrackerSummary'
import { TrackerTimeline, describeEntry } from '../components/tracker/TrackerTimeline'
import { Button } from '../components/ui/Button'
import { SectionHeading } from '../components/ui/SectionHeading'
import { Sheet } from '../components/ui/Sheet'
import { useToast } from '../components/ui/Toast'
import { BABY_CONTEXT, DEMO_PROFILE } from '../data/demo'
import { getActivityMeta } from '../data/tracker'
import { useTracker } from '../hooks/useTracker'
import type { TrackerActivityType, TrackerEntry } from '../types'
import { formatBabyAge, formatLongDate } from '../utils/date'
import { addDays, entriesForDay, isSameDay, startOfDay, summarizeDay } from '../utils/tracker'

function savedMessage(type: TrackerActivityType): string {
  if (type === 'diaper') return 'Diaper change logged'

  return `${getActivityMeta(type).label} logged`
}

function EmptyState({ isToday, onAdd }: { isToday: boolean; onAdd: () => void }) {
  return (
    <div className="flex flex-col items-center gap-3 rounded-3xl border border-dashed border-line bg-surface px-6 py-12 text-center">
      <span className="grid h-12 w-12 place-items-center rounded-2xl bg-sage-soft text-primary-dark">
        <Activity size={22} />
      </span>
      <h3 className="text-[15px] font-semibold text-ink">
        Nothing logged {isToday ? 'today' : 'on this day'}
      </h3>
      <p className="max-w-sm text-[13.5px] leading-relaxed text-muted">
        Add a feeding, diaper change or sleep — it only takes a moment.
      </p>
      <Button onClick={onAdd}>
        <Plus size={16} />
        Add activity
      </Button>
    </div>
  )
}

export function TrackerPage() {
  const { entries, addEntry, deleteEntry } = useTracker()
  const { showToast } = useToast()

  const [selectedDay, setSelectedDay] = useState(() => startOfDay(new Date()))
  const [sheetOpen, setSheetOpen] = useState(false)
  const [sheetType, setSheetType] = useState<TrackerActivityType>('feeding')
  const [pendingDelete, setPendingDelete] = useState<TrackerEntry | null>(null)

  const today = startOfDay(new Date())
  const isViewingToday = isSameDay(selectedDay, today)

  const dayEntries = useMemo(() => entriesForDay(entries, selectedDay), [entries, selectedDay])
  const summary = useMemo(() => summarizeDay(entries, selectedDay), [entries, selectedDay])

  function openAdd(type: TrackerActivityType) {
    setSheetType(type)
    setSheetOpen(true)
  }

  function handleSave(entry: TrackerEntry) {
    addEntry(entry)
    setSheetOpen(false)
    showToast(savedMessage(entry.type))
  }

  function confirmDelete() {
    if (!pendingDelete) return

    deleteEntry(pendingDelete.id)
    showToast(`${getActivityMeta(pendingDelete.type).label} entry deleted`)
    setPendingDelete(null)
  }

  return (
    <div className="space-y-8">
      <header className="rounded-3xl border border-line bg-surface p-5 shadow-soft sm:p-7">
        <div className="flex items-start gap-4">
          <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-lavender text-lavender-ink">
            <Activity size={26} strokeWidth={1.9} />
          </span>
          <div className="min-w-0">
            <h1 className="text-2xl font-semibold tracking-tight text-ink sm:text-[26px]">
              Tracker
            </h1>
            <p className="mt-2 max-w-xl text-[15px] leading-relaxed text-muted">
              Log feedings, diaper changes and sleep in a couple of taps — so patterns become
              visible instead of overwhelming.
            </p>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-3">
          <Button onClick={() => openAdd('feeding')}>
            <Plus size={16} />
            Add activity
          </Button>
          <span className="inline-flex max-w-full items-center gap-2 rounded-2xl border border-line bg-background px-3.5 py-2 text-[13px] text-muted">
            <Baby size={15} className="shrink-0 text-peach-ink" />
            <span className="truncate">
              {DEMO_PROFILE.babyName} · {formatBabyAge(BABY_CONTEXT.ageInDays)}
            </span>
          </span>
        </div>
      </header>

      <section className="space-y-3">
        <div className="flex items-center justify-between gap-3 rounded-2xl border border-line bg-surface p-2 shadow-soft">
          <button
            type="button"
            onClick={() => setSelectedDay((day) => addDays(day, -1))}
            aria-label="Previous day"
            className="grid h-9 w-9 shrink-0 place-items-center rounded-xl text-muted transition hover:bg-sage-soft hover:text-ink"
          >
            <ChevronLeft size={18} />
          </button>

          <div className="min-w-0 text-center">
            <p className="truncate text-sm font-semibold text-ink">
              {isViewingToday ? 'Today' : formatLongDate(selectedDay)}
            </p>
            {isViewingToday ? (
              <p className="truncate text-xs text-muted">{formatLongDate(selectedDay)}</p>
            ) : null}
          </div>

          <button
            type="button"
            onClick={() => setSelectedDay((day) => addDays(day, 1))}
            disabled={isViewingToday}
            aria-label="Next day"
            className="grid h-9 w-9 shrink-0 place-items-center rounded-xl text-muted transition hover:bg-sage-soft hover:text-ink disabled:pointer-events-none disabled:opacity-30"
          >
            <ChevronRight size={18} />
          </button>
        </div>

        {!isViewingToday ? (
          <button
            type="button"
            onClick={() => setSelectedDay(startOfDay(new Date()))}
            className="inline-flex items-center gap-1.5 px-1 text-[13px] font-medium text-primary-dark transition hover:underline"
          >
            <RotateCcw size={14} />
            Back to today
          </button>
        ) : null}
      </section>

      <section>
        <SectionHeading
          title={isViewingToday ? "Today's summary" : 'Summary'}
          description="Counts and total sleep for the selected day."
        />
        <TrackerSummary {...summary} />
      </section>

      <section>
        <SectionHeading
          title="Log an activity"
          description="Pick a type to add it with today's time."
        />
        <TrackerQuickAdd onSelect={openAdd} />
      </section>

      <section>
        <SectionHeading
          title={isViewingToday ? "Today's activity" : 'Activity'}
          description="Newest first."
          badge={
            dayEntries.length > 0
              ? `${dayEntries.length} ${dayEntries.length === 1 ? 'entry' : 'entries'}`
              : undefined
          }
        />
        {dayEntries.length > 0 ? (
          <TrackerTimeline entries={dayEntries} onDelete={setPendingDelete} />
        ) : (
          <EmptyState isToday={isViewingToday} onAdd={() => openAdd('feeding')} />
        )}
      </section>

      <AddActivitySheet
        open={sheetOpen}
        initialType={sheetType}
        onClose={() => setSheetOpen(false)}
        onSave={handleSave}
      />

      <Sheet
        open={pendingDelete !== null}
        title="Delete this entry?"
        description="This removes it from your tracker on this device."
        onClose={() => setPendingDelete(null)}
      >
        {pendingDelete ? (
          <div className="space-y-4">
            <p className="rounded-2xl border border-line bg-background px-4 py-3 text-sm text-ink">
              <span className="font-medium">{getActivityMeta(pendingDelete.type).label}</span>
              <span className="text-muted"> — {describeEntry(pendingDelete)}</span>
            </p>
            <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <Button variant="secondary" onClick={() => setPendingDelete(null)}>
                Cancel
              </Button>
              <Button variant="danger" onClick={confirmDelete}>
                Delete entry
              </Button>
            </div>
          </div>
        ) : null}
      </Sheet>

      <p className="flex items-start gap-2.5 rounded-2xl border border-line bg-surface px-4 py-3.5 text-[12.5px] leading-relaxed text-muted shadow-soft">
        <Activity size={17} className="mt-px shrink-0 text-primary" />
        <span>
          Your tracker is stored only on this device and is a personal record — not a medical chart.
          For any concerns about your baby&apos;s feeding, sleep or health, talk to your paediatrician.
        </span>
      </p>
    </div>
  )
}
