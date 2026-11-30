import { AlertTriangle, OctagonAlert } from 'lucide-react'

import type { SafetyLevel } from '../../types'

interface SafetyNoticeProps {
  level: SafetyLevel
}

/**
 * Extra emphasis for non-routine answers.
 *
 * Urgency is never carried by colour alone — every state pairs an icon with
 * explicit wording, and the urgent state announces itself to screen readers.
 */
export function SafetyNotice({ level }: SafetyNoticeProps) {
  if (level === 'urgent') {
    return (
      <div
        role="alert"
        className="mb-3 flex items-start gap-2.5 rounded-2xl border border-urgent-ink/25 bg-urgent px-3.5 py-3 text-urgent-ink"
      >
        <OctagonAlert size={18} className="mt-px shrink-0" />
        <div className="min-w-0 text-[13px] leading-relaxed">
          <p className="font-semibold">This may need urgent medical attention</p>
          <p className="mt-0.5">
            Contact your paediatrician or your local emergency number right away. If you are
            unsure, seek help now rather than waiting.
          </p>
        </div>
      </div>
    )
  }

  if (level === 'caution') {
    return (
      <div className="mb-3 flex items-start gap-2.5 rounded-2xl border border-caution-ink/20 bg-caution px-3.5 py-2.5 text-caution-ink">
        <AlertTriangle size={17} className="mt-px shrink-0" />
        <p className="min-w-0 text-[13px] leading-relaxed">
          <span className="font-semibold">Worth keeping an eye on.</span> If this continues or
          worries you, check with your paediatrician.
        </p>
      </div>
    )
  }

  return null
}
