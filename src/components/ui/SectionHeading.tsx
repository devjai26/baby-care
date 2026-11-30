interface SectionHeadingProps {
  title: string
  description?: string
  /** Short label rendered on the right, e.g. "Sample data". */
  badge?: string
}

export function SectionHeading({ title, description, badge }: SectionHeadingProps) {
  return (
    <div className="mb-3 flex items-start justify-between gap-4 px-1">
      <div className="min-w-0">
        <h2 className="text-[15px] font-semibold tracking-tight text-ink sm:text-base">{title}</h2>
        {description ? <p className="mt-0.5 text-[13px] text-muted">{description}</p> : null}
      </div>
      {badge ? (
        <span className="shrink-0 whitespace-nowrap rounded-full bg-sand px-2.5 py-1 text-[11px] font-semibold text-sand-ink">
          {badge}
        </span>
      ) : null}
    </div>
  )
}
