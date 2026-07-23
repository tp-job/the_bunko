import type { FC, ReactNode } from 'react'
import { cn } from '../lib/utils'

/**
 * The single container every app page renders inside.
 *
 * Widths are a fixed set rather than per-page values so that margins, padding,
 * and the left edge of the content line up when navigating between pages.
 *
 *  narrow — settings-style forms and FAQ
 *  prose  — long-form reading (docs, a single prompt or rule set)
 *  wide   — index pages with card grids and tables
 */
export type PageWidth = 'narrow' | 'prose' | 'wide'

const widthClass: Record<PageWidth, string> = {
  narrow: 'max-w-3xl',
  prose: 'max-w-4xl',
  wide: 'max-w-6xl',
}

interface PageShellProps {
  width?: PageWidth
  children: ReactNode
  className?: string
}

const PageShell: FC<PageShellProps> = ({ width = 'wide', children, className }) => (
  <div className="relative flex flex-col min-h-screen pb-20" style={{ backgroundColor: 'var(--color-background)' }}>
    <div className={cn('flex-1 w-full mx-auto font-body px-8 md:px-16 py-12', widthClass[width], className)}>
      {children}
    </div>
  </div>
)

export default PageShell
