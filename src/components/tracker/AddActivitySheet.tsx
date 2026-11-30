import { useEffect, useId, useState } from 'react'
import type { ReactNode } from 'react'

import {
  DIAPER_KIND_OPTIONS,
  FEEDING_KIND_OPTIONS,
  TRACKER_ACTIVITIES,
  getActivityMeta,
} from '../../data/tracker'
import type { KindOption } from '../../data/tracker'
import { createEntryId } from '../../lib/trackerStorage'
import type { DiaperKind, FeedingKind, TrackerActivityType, TrackerEntry } from '../../types'
import { fromDatetimeLocalValue, toDatetimeLocalValue, validateSleepDates } from '../../utils/tracker'
import { Button } from '../ui/Button'
import { Sheet } from '../ui/Sheet'
import { cn } from '../ui/cn'

interface AddActivitySheetProps {
  open: boolean
  /** Which tab the sheet opens on. */
  initialType: TrackerActivityType
  onClose: () => void
  onSave: (entry: TrackerEntry) => void
}

const inputClass =
  'h-11 w-full rounded-xl border border-line bg-surface px-3.5 text-sm text-ink outline-none transition placeholder:text-muted/80 focus:border-primary/40'

const textareaClass =
  'min-h-[76px] w-full resize-none rounded-xl border border-line bg-surface px-3.5 py-3 text-sm text-ink outline-none transition placeholder:text-muted/80 focus:border-primary/40'

function Field({
  label,
  htmlFor,
  error,
  hint,
  children,
}: {
  label: string
  htmlFor?: string
  error?: string
  hint?: string
  children: ReactNode
}) {
  return (
    <div>
      <label htmlFor={htmlFor} className="mb-1.5 block text-[13px] font-medium text-ink">
        {label}
      </label>
      {children}
      {error ? (
        <p className="mt-1.5 text-xs text-urgent-ink">{error}</p>
      ) : hint ? (
        <p className="mt-1.5 text-xs text-muted">{hint}</p>
      ) : null}
    </div>
  )
}

function SegmentedControl<T extends string>({
  options,
  value,
  onChange,
  ariaLabel,
}: {
  options: KindOption<T>[]
  value: T
  onChange: (value: T) => void
  ariaLabel: string
}) {
  return (
    <div role="radiogroup" aria-label={ariaLabel} className="flex flex-wrap gap-2">
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          role="radio"
          aria-checked={value === option.value}
          onClick={() => onChange(option.value)}
          className={cn(
            'rounded-full border px-3.5 py-2 text-[13px] font-medium transition',
            value === option.value
              ? 'border-primary bg-primary text-white shadow-soft'
              : 'border-line bg-surface text-muted hover:border-primary/35 hover:text-ink',
          )}
        >
          {option.label}
        </button>
      ))}
    </div>
  )
}

export function AddActivitySheet({ open, initialType, onClose, onSave }: AddActivitySheetProps) {
  const fieldId = useId()

  const [type, setType] = useState<TrackerActivityType>(initialType)
  const [at, setAt] = useState(() => toDatetimeLocalValue(new Date()))
  const [notes, setNotes] = useState('')
  const [feedingKind, setFeedingKind] = useState<FeedingKind>('breastfeeding')
  const [amountMl, setAmountMl] = useState('')
  const [durationMin, setDurationMin] = useState('')
  const [diaperKind, setDiaperKind] = useState<DiaperKind>('wet')
  const [sleepStart, setSleepStart] = useState(() => toDatetimeLocalValue(new Date()))
  const [sleepEnd, setSleepEnd] = useState('')
  const [errors, setErrors] = useState<Record<string, string>>({})

  // Every time the sheet opens, start from a clean, current-time form.
  useEffect(() => {
    if (!open) return

    const now = new Date()
    setType(initialType)
    setAt(toDatetimeLocalValue(now))
    setSleepStart(toDatetimeLocalValue(now))
    setSleepEnd('')
    setNotes('')
    setFeedingKind('breastfeeding')
    setAmountMl('')
    setDurationMin('')
    setDiaperKind('wet')
    setErrors({})
  }, [open, initialType])

  function handleSubmit() {
    const nextErrors: Record<string, string> = {}
    const trimmedNotes = notes.trim()
    const entryNotes = trimmedNotes.length > 0 ? trimmedNotes : undefined

    let entry: TrackerEntry | null = null

    if (type === 'feeding') {
      const atDate = fromDatetimeLocalValue(at)
      if (!atDate) nextErrors.at = 'Choose a valid date and time.'

      const amount = amountMl.trim() === '' ? undefined : Number(amountMl)
      if (amount !== undefined && (!Number.isFinite(amount) || amount <= 0 || amount > 2000)) {
        nextErrors.amountMl = 'Enter an amount between 1 and 2000 ml.'
      }

      const duration = durationMin.trim() === '' ? undefined : Number(durationMin)
      if (duration !== undefined && (!Number.isFinite(duration) || duration <= 0 || duration > 600)) {
        nextErrors.durationMin = 'Enter a duration between 1 and 600 minutes.'
      }

      if (atDate && Object.keys(nextErrors).length === 0) {
        entry = {
          id: createEntryId(),
          type: 'feeding',
          at: atDate.toISOString(),
          feedingKind,
          amountMl: amount,
          durationMin: duration,
          notes: entryNotes,
        }
      }
    } else if (type === 'diaper') {
      const atDate = fromDatetimeLocalValue(at)
      if (!atDate) nextErrors.at = 'Choose a valid date and time.'

      if (atDate) {
        entry = {
          id: createEntryId(),
          type: 'diaper',
          at: atDate.toISOString(),
          diaperKind,
          notes: entryNotes,
        }
      }
    } else {
      const start = fromDatetimeLocalValue(sleepStart)
      const end = fromDatetimeLocalValue(sleepEnd)
      const result = validateSleepDates(start, end)

      if (!result.ok) {
        nextErrors.sleep = result.message ?? 'Check the sleep times.'
      } else if (start && end) {
        entry = {
          id: createEntryId(),
          type: 'sleep',
          at: start.toISOString(),
          endedAt: end.toISOString(),
          notes: entryNotes,
        }
      }
    }

    if (!entry) {
      setErrors(nextErrors)
      return
    }

    setErrors({})
    onSave(entry)
  }

  const meta = getActivityMeta(type)

  return (
    <Sheet
      open={open}
      title="Add activity"
      description="A quick note for today — you can change the time if it happened earlier."
      onClose={onClose}
    >
      <form
        onSubmit={(event) => {
          event.preventDefault()
          handleSubmit()
        }}
        className="space-y-5"
        noValidate
      >
        <div
          role="radiogroup"
          aria-label="Activity type"
          className="grid grid-cols-3 gap-1.5 rounded-2xl bg-sage-soft/60 p-1.5"
        >
          {TRACKER_ACTIVITIES.map((activity) => {
            const active = type === activity.key

            return (
              <button
                key={activity.key}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => {
                  setType(activity.key)
                  setErrors({})
                }}
                className={cn(
                  'flex flex-col items-center gap-1.5 rounded-xl px-2 py-2.5 text-[12.5px] font-medium transition',
                  active ? 'bg-surface text-ink shadow-soft' : 'text-muted hover:text-ink',
                )}
              >
                <activity.icon size={18} />
                {activity.label}
              </button>
            )
          })}
        </div>

        {type === 'feeding' ? (
          <div className="space-y-5">
            <Field label="Feeding type">
              <SegmentedControl
                options={FEEDING_KIND_OPTIONS}
                value={feedingKind}
                onChange={setFeedingKind}
                ariaLabel="Feeding type"
              />
            </Field>

            <div className="grid gap-5 sm:grid-cols-2">
              <Field
                label="Amount (ml)"
                htmlFor={`${fieldId}-amount`}
                error={errors.amountMl}
                hint="Optional — for bottle or formula."
              >
                <input
                  id={`${fieldId}-amount`}
                  type="number"
                  inputMode="numeric"
                  min={1}
                  value={amountMl}
                  onChange={(event) => setAmountMl(event.target.value)}
                  placeholder="e.g. 90"
                  className={inputClass}
                />
              </Field>

              <Field
                label="Duration (minutes)"
                htmlFor={`${fieldId}-duration`}
                error={errors.durationMin}
                hint="Optional."
              >
                <input
                  id={`${fieldId}-duration`}
                  type="number"
                  inputMode="numeric"
                  min={1}
                  value={durationMin}
                  onChange={(event) => setDurationMin(event.target.value)}
                  placeholder="e.g. 18"
                  className={inputClass}
                />
              </Field>
            </div>

            <Field label="Date and time" htmlFor={`${fieldId}-at`} error={errors.at}>
              <input
                id={`${fieldId}-at`}
                type="datetime-local"
                value={at}
                onChange={(event) => setAt(event.target.value)}
                className={inputClass}
              />
            </Field>
          </div>
        ) : null}

        {type === 'diaper' ? (
          <div className="space-y-5">
            <Field label="Type">
              <SegmentedControl
                options={DIAPER_KIND_OPTIONS}
                value={diaperKind}
                onChange={setDiaperKind}
                ariaLabel="Diaper type"
              />
            </Field>

            <Field label="Date and time" htmlFor={`${fieldId}-at`} error={errors.at}>
              <input
                id={`${fieldId}-at`}
                type="datetime-local"
                value={at}
                onChange={(event) => setAt(event.target.value)}
                className={inputClass}
              />
            </Field>
          </div>
        ) : null}

        {type === 'sleep' ? (
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Start time" htmlFor={`${fieldId}-sleep-start`}>
              <input
                id={`${fieldId}-sleep-start`}
                type="datetime-local"
                value={sleepStart}
                onChange={(event) => setSleepStart(event.target.value)}
                className={inputClass}
              />
            </Field>

            <Field label="End time" htmlFor={`${fieldId}-sleep-end`} error={errors.sleep}>
              <input
                id={`${fieldId}-sleep-end`}
                type="datetime-local"
                value={sleepEnd}
                onChange={(event) => setSleepEnd(event.target.value)}
                className={inputClass}
              />
            </Field>
          </div>
        ) : null}

        <Field label="Notes" htmlFor={`${fieldId}-notes`} hint="Optional — anything worth remembering.">
          <textarea
            id={`${fieldId}-notes`}
            value={notes}
            onChange={(event) => setNotes(event.target.value)}
            placeholder="e.g. fed well, settled quickly"
            className={textareaClass}
          />
        </Field>

        <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit">Save {meta.label.toLowerCase()}</Button>
        </div>
      </form>
    </Sheet>
  )
}
