import type { FC } from 'react'
import { cn } from '../lib/utils'
import CopyButton from './CopyButton'
import DownloadButton from './DownloadButton'

interface CodeBlockProps {
  /** Text rendered in the block and placed on the clipboard. */
  value: string
  /** Small label in the block header, e.g. a filename. */
  title: string
  /** When set, a download control writes the value to this filename. */
  filename?: string
  /** Caps the visible height and scrolls the overflow. */
  maxHeight?: string
  className?: string
}

const CodeBlock: FC<CodeBlockProps> = ({ value, title, filename, maxHeight, className }) => (
  <div
    className={cn(
      'rounded-2xl overflow-hidden border border-outline-variant/30 bg-surface-container-lowest shadow-2xl',
      className
    )}
  >
    <div className="flex items-center justify-between gap-4 px-6 py-4 bg-surface-container-high border-b border-outline-variant/20">
      <span className="font-headline text-[10px] uppercase tracking-widest text-white/40 truncate">
        {title}
      </span>
      <div className="flex items-center gap-5 flex-shrink-0">
        {filename && <DownloadButton filename={filename} value={value} label="Save" />}
        <CopyButton value={value} label="Copy" />
      </div>
    </div>
    <pre
      className="p-6 md:p-8 m-0 font-mono text-xs md:text-sm leading-relaxed overflow-auto whitespace-pre-wrap text-white/90"
      style={maxHeight ? { maxHeight } : undefined}
    >
      {value}
    </pre>
  </div>
)

export default CodeBlock
