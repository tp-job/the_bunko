import { useEffect, useMemo, useRef, useState, type FC } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search } from 'lucide-react'
import { skills } from '../data/skill_data'
import { prompts } from '../data/prompts'
import { ruleSets } from '../data/rules'
import { tools, toolHost } from '../data/tools'

interface Hit {
  kind: 'Skill' | 'Prompt' | 'Rules' | 'Tool'
  title: string
  subtitle: string
  to: string
  icon: string
  text: string
}

const searchIndex: Hit[] = [
  ...skills.map((s): Hit => ({
    kind: 'Skill', title: s.title, subtitle: s.category, to: `/library/${s.id}`, icon: s.icon,
    text: `${s.title} ${s.category} ${s.tags.join(' ')} ${s.id} ${s.summary} ${s.triggers.join(' ')}`.toLowerCase(),
  })),
  ...prompts.map((p): Hit => ({
    kind: 'Prompt', title: p.title, subtitle: p.category, to: `/prompts/${p.slug}`, icon: 'edit_note',
    text: `${p.title} ${p.category} ${p.tags.join(' ')}`.toLowerCase(),
  })),
  ...ruleSets.map((r): Hit => ({
    kind: 'Rules', title: r.title, subtitle: r.tagline, to: `/rules/${r.slug}`, icon: 'gavel',
    text: `${r.title} ${r.tagline} ${r.description}`.toLowerCase(),
  })),
  // Tools link to the directory page, not the external site — search stays internal.
  ...tools.map((t): Hit => ({
    kind: 'Tool', title: t.name, subtitle: toolHost(t.url), to: '/tools', icon: 'construction',
    text: `${t.name} ${t.detail} ${toolHost(t.url)}`.toLowerCase(),
  })),
]

const GlobalSearch: FC = () => {
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const navigate = useNavigate()

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return []
    return searchIndex.filter((hit) => hit.text.includes(q)).slice(0, 8)
  }, [query])

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        inputRef.current?.focus()
      }
      if (event.key === 'Escape') {
        setOpen(false)
        inputRef.current?.blur()
      }
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [])

  useEffect(() => {
    const onClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false)
      }
    }
    document.addEventListener('mousedown', onClickOutside)
    return () => document.removeEventListener('mousedown', onClickOutside)
  }, [])

  const go = (to: string) => {
    navigate(to)
    setQuery('')
    setOpen(false)
    inputRef.current?.blur()
  }

  return (
    <div ref={containerRef} className="relative hidden md:flex lg:hidden xl:flex items-center">
      <Search size={16} className="absolute left-3 text-white/40 pointer-events-none" aria-hidden="true" />
      <label htmlFor="global-search" className="sr-only">Search skills, prompts, and rules</label>
      <input
        id="global-search"
        ref={inputRef}
        type="search"
        role="combobox"
        aria-expanded={open && results.length > 0}
        aria-controls="global-search-results"
        autoComplete="off"
        placeholder="Search skills, prompts..."
        value={query}
        onChange={(event) => {
          setQuery(event.target.value)
          setOpen(true)
        }}
        onFocus={() => setOpen(true)}
        onKeyDown={(event) => {
          if (event.key === 'Enter' && results[0]) go(results[0].to)
        }}
        className="flex w-64 xl:w-44 2xl:w-64 rounded-lg border border-[var(--color-outline-variant)]/20 bg-[var(--color-surface-container-high)]/50 pl-9 pr-14 py-2 text-sm text-white placeholder:text-[var(--color-on-surface-variant)]/40 focus:outline-none focus:ring-1 focus:ring-[var(--color-primary)]/50 focus:border-[var(--color-primary)]/50 transition-all"
      />
      {!query && (
        <span className="absolute right-3 text-[10px] font-bold border border-white/20 px-1.5 rounded text-white/30 uppercase pointer-events-none">
          ⌘K
        </span>
      )}

      {open && query && (
        <ul
          id="global-search-results"
          role="listbox"
          className="absolute top-full mt-2 left-0 w-96 max-w-[90vw] rounded-xl border border-white/10 shadow-2xl overflow-hidden z-50 list-none p-0 m-0"
          style={{ backgroundColor: 'var(--color-surface-container-highest)' }}
        >
          {results.length === 0 ? (
            <li className="px-4 py-6 text-sm text-white/40 text-center">No matches for "{query}"</li>
          ) : (
            results.map((hit) => (
              <li key={`${hit.kind}-${hit.to}`}>
                <button
                  type="button"
                  role="option"
                  aria-selected={false}
                  onClick={() => go(hit.to)}
                  className="w-full flex items-center gap-3 px-4 py-3 text-left hover:bg-white/5 transition-colors"
                >
                  <span className="material-symbols-outlined text-[var(--color-primary)] flex-shrink-0" style={{ fontSize: '18px' }} aria-hidden="true">
                    {hit.icon}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm text-white truncate">{hit.title}</span>
                    <span className="block text-[10px] text-white/40 uppercase tracking-widest font-bold">{hit.subtitle}</span>
                  </span>
                  <span className="text-[9px] font-bold uppercase tracking-widest text-white/30 flex-shrink-0">{hit.kind}</span>
                </button>
              </li>
            ))
          )}
        </ul>
      )}
    </div>
  )
}

export default GlobalSearch
