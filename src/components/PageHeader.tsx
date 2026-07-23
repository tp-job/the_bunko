import type { FC, ReactNode } from 'react'
import { Badge } from './ui/badge'

interface PageHeaderProps {
  /** Small pill above the title. */
  badge?: string
  /** Muted counter beside the badge, e.g. "28 Skills". */
  meta?: string
  /**
   * Rendered as the `<h1>`. Wrap the accented word in a
   * `<span className="text-[var(--color-primary)]">` for the split-colour treatment.
   */
  title: ReactNode
  description?: ReactNode
  /** Buttons rendered under the description (copy/download, etc.). */
  actions?: ReactNode
}

/**
 * The hero block shared by every app page, so title size, spacing, and the
 * badge/meta row stay identical across Skills, Prompts, Rules, Docs, and Settings.
 */
const PageHeader: FC<PageHeaderProps> = ({ badge, meta, title, description, actions }) => (
  <header className="mb-12">
    {(badge || meta) && (
      <div className="flex items-center gap-4 mb-4">
        {badge && <Badge variant="primary">{badge}</Badge>}
        {meta && (
          <span className="text-[10px] uppercase tracking-[0.3em] text-white/30 font-headline">
            {meta}
          </span>
        )}
      </div>
    )}

    <h1 className="font-headline text-5xl md:text-6xl font-black tracking-tighter mb-6 text-white">
      {title}
    </h1>

    {description && (
      <p className="text-xl text-white/60 font-light leading-relaxed max-w-2xl">
        {description}
      </p>
    )}

    {actions && <div className="flex flex-wrap items-center gap-6 mt-8">{actions}</div>}
  </header>
)

export default PageHeader
