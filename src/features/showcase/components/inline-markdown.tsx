import { Fragment } from 'react'

const TOKEN = /(`[^`]+`|\*\*[^*]+\*\*)/

/** Renders `inline code` and **bold** spans; everything else is plain text. */
export function InlineMarkdown({ text }: { text: string }) {
  return text.split(TOKEN).map((part, index) => {
    if (part.startsWith('`') && part.endsWith('`') && part.length > 1) {
      return (
        <code key={index} className="rounded bg-muted px-1 py-0.5 font-mono text-[0.85em]">
          {part.slice(1, -1)}
        </code>
      )
    }
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return (
        <strong key={index} className="font-semibold">
          {part.slice(2, -2)}
        </strong>
      )
    }
    return <Fragment key={index}>{part}</Fragment>
  })
}
