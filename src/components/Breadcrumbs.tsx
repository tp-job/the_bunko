import type { FC } from 'react'
import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'

export interface Crumb {
  label: string
  /** Omit on the final crumb — it renders as the current page. */
  to?: string
}

interface BreadcrumbsProps {
  /** "The Bunko" is prepended automatically; pass only the trail after it. */
  trail: Crumb[]
}

const Breadcrumbs: FC<BreadcrumbsProps> = ({ trail }) => (
  <nav
    aria-label="Breadcrumb"
    className="flex items-center gap-2 text-[10px] font-headline uppercase tracking-[0.2em] text-white/40 mb-8"
  >
    <Link
      to="/dashboard"
      className="hover:text-primary transition-colors rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-primary)]"
    >
      The Bunko
    </Link>
    {trail.map((crumb) => (
      <span key={crumb.label} className="flex items-center gap-2">
        <ChevronRight size={10} aria-hidden="true" />
        {crumb.to ? (
          <Link
            to={crumb.to}
            className="hover:text-primary transition-colors rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-primary)]"
          >
            {crumb.label}
          </Link>
        ) : (
          <span className="text-white" aria-current="page">{crumb.label}</span>
        )}
      </span>
    ))}
  </nav>
)

export default Breadcrumbs
