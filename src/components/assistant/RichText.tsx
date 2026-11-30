import type { ReactNode } from 'react'

/**
 * Renders assistant replies as safe React elements.
 *
 * The model returns plain text, so we support a deliberately small subset —
 * paragraphs, line breaks, `- ` bullets, `1. ` numbered steps and `**bold**`.
 * Nothing is ever passed to `dangerouslySetInnerHTML`, so any HTML the model
 * emits is shown as literal text instead of being executed.
 */

type Block =
  | { kind: 'paragraph'; lines: string[] }
  | { kind: 'bullets'; items: string[] }
  | { kind: 'numbers'; items: string[] }

const BULLET = /^\s*[-*\u2022]\s+(.*)$/
const NUMBERED = /^\s*\d+[.)]\s+(.*)$/
const BOLD = /(\*\*[^*]+\*\*)/g

function renderInline(text: string, keyPrefix: string): ReactNode[] {
  return text.split(BOLD).map((part, index) => {
    const key = `${keyPrefix}-${index}`

    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return (
        <strong key={key} className="font-semibold text-ink">
          {part.slice(2, -2)}
        </strong>
      )
    }

    return <span key={key}>{part}</span>
  })
}

function parseBlocks(text: string): Block[] {
  const lines = text.replace(/\r\n?/g, '\n').split('\n')
  const blocks: Block[] = []
  let current: Block | null = null

  const flush = () => {
    if (current) blocks.push(current)
    current = null
  }

  for (const line of lines) {
    if (line.trim().length === 0) {
      flush()
      continue
    }

    const bullet = BULLET.exec(line)
    if (bullet) {
      if (current?.kind !== 'bullets') {
        flush()
        current = { kind: 'bullets', items: [] }
      }
      current.items.push(bullet[1])
      continue
    }

    const numbered = NUMBERED.exec(line)
    if (numbered) {
      if (current?.kind !== 'numbers') {
        flush()
        current = { kind: 'numbers', items: [] }
      }
      current.items.push(numbered[1])
      continue
    }

    if (current?.kind !== 'paragraph') {
      flush()
      current = { kind: 'paragraph', lines: [] }
    }
    current.lines.push(line.trim())
  }

  flush()

  return blocks
}

export function RichText({ text }: { text: string }) {
  const blocks = parseBlocks(text)

  return (
    <div className="space-y-3">
      {blocks.map((block, blockIndex) => {
        const key = `block-${blockIndex}`

        if (block.kind === 'bullets') {
          return (
            <ul key={key} className="space-y-1.5">
              {block.items.map((item, itemIndex) => (
                <li key={`${key}-${itemIndex}`} className="flex gap-2.5">
                  <span aria-hidden="true" className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-primary/70" />
                  <span className="min-w-0 flex-1">{renderInline(item, `${key}-${itemIndex}`)}</span>
                </li>
              ))}
            </ul>
          )
        }

        if (block.kind === 'numbers') {
          return (
            <ol key={key} className="space-y-1.5">
              {block.items.map((item, itemIndex) => (
                <li key={`${key}-${itemIndex}`} className="flex gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-sage-soft text-[11px] font-semibold text-primary-dark"
                  >
                    {itemIndex + 1}
                  </span>
                  <span className="min-w-0 flex-1">{renderInline(item, `${key}-${itemIndex}`)}</span>
                </li>
              ))}
            </ol>
          )
        }

        return (
          <p key={key} className="leading-relaxed">
            {block.lines.map((line, lineIndex) => (
              <span key={`${key}-${lineIndex}`}>
                {lineIndex > 0 ? <br /> : null}
                {renderInline(line, `${key}-${lineIndex}`)}
              </span>
            ))}
          </p>
        )
      })}
    </div>
  )
}
