import type { FC } from 'react'
import { Search } from 'lucide-react'

interface FilterBarProps<T extends string = string> {
  /** Omit to render a search-only bar — used where category picking lives in the sidebar instead. */
  categories?: readonly T[]
  activeCategory?: T
  onCategoryChange?: (category: T) => void
  search: string
  onSearchChange: (value: string) => void
  searchPlaceholder?: string
  /** Accessible name for the search field, e.g. "Search skills". */
  searchLabel: string
}

/**
 * Category chips plus a search field. Categories are optional — pages that
 * surface category picking in the sidebar instead just get the search field.
 */
const FilterBar: FC<FilterBarProps> = ({
  categories,
  activeCategory,
  onCategoryChange,
  search,
  onSearchChange,
  searchPlaceholder = 'Search…',
  searchLabel,
}) => (
  <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-10">
    {categories && categories.length > 0 ? (
      <div className="flex flex-wrap gap-2">
        {categories.map((category) => {
          const isActive = activeCategory === category
          return (
            <button
              key={category}
              type="button"
              onClick={() => onCategoryChange?.(category)}
              aria-pressed={isActive}
              className="font-headline px-4 py-2 rounded-full font-bold text-[11px] uppercase tracking-widest transition-all duration-200 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)]"
              style={{
                backgroundColor: isActive ? 'var(--color-primary)' : 'rgba(38,38,38,0.8)',
                color: isActive ? 'var(--color-on-primary)' : 'rgba(255,255,255,0.5)',
                border: isActive ? 'none' : '1px solid rgba(72,72,72,0.3)',
              }}
            >
              {category}
            </button>
          )
        })}
      </div>
    ) : (
      <div />
    )}

    <div className="relative flex-shrink-0">
      <Search
        size={14}
        className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
        style={{ color: 'var(--color-on-surface-variant)' }}
        aria-hidden="true"
      />
      <input
        type="search"
        aria-label={searchLabel}
        className="rounded-full py-2 pl-9 pr-5 text-sm w-60 border border-[rgba(72,72,72,0.3)] focus:outline-none focus:ring-1 focus:ring-[var(--color-primary)]/50 placeholder:text-white/30"
        placeholder={searchPlaceholder}
        value={search}
        onChange={(event) => onSearchChange(event.target.value)}
        style={{ backgroundColor: 'rgba(38,38,38,0.8)', color: 'white' }}
      />
    </div>
  </div>
)

export default FilterBar
