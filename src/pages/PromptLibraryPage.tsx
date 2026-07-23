import { useMemo, useState, type FC } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { ArrowRight, Sparkles, X } from 'lucide-react'
import { Badge } from '../components/ui/badge'
import CopyButton from '../components/CopyButton'
import PageShell from '../layouts/PageShell'
import Breadcrumbs from '../components/Breadcrumbs'
import PageHeader from '../components/PageHeader'
import FilterBar from '../components/FilterBar'
import { prompts } from '../data/prompts'
import { usePreferences } from '../lib/preferences'

const PromptLibraryPage: FC = () => {
  const { density } = usePreferences()
  const [search, setSearch] = useState('')
  const [searchParams, setSearchParams] = useSearchParams()
  const activeCategory = searchParams.get('category')

  const clearCategory = () => {
    const next = new URLSearchParams(searchParams)
    next.delete('category')
    setSearchParams(next)
  }

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase()
    return prompts.filter((prompt) => {
      if (activeCategory && prompt.category !== activeCategory) return false
      if (!query) return true
      return (
        prompt.title.toLowerCase().includes(query) ||
        prompt.description.toLowerCase().includes(query) ||
        prompt.tags.some((tag) => tag.toLowerCase().includes(query))
      )
    })
  }, [activeCategory, search])

  return (
    <PageShell width="wide">
      <Breadcrumbs trail={[{ label: 'Prompts' }]} />

      <PageHeader
        badge="Library"
        meta={`${prompts.length} Prompts`}
        title={<>Prompt <span className="text-[var(--color-primary)]">Library</span></>}
        description="Ready-to-use prompts for the tasks your agents run every day. Copy one, drop in your context, and go. Browse by category in the sidebar."
      />

      {activeCategory && (
        <button
          type="button"
          onClick={clearCategory}
          className="font-headline inline-flex items-center gap-2 mb-6 px-3 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-widest transition-colors hover:bg-white/10"
          style={{ backgroundColor: 'rgba(230,253,84,0.1)', color: 'var(--color-primary)' }}
        >
          {activeCategory}
          <X size={12} aria-hidden="true" />
        </button>
      )}

      <FilterBar
        search={search}
        onSearchChange={setSearch}
        searchLabel="Search prompts"
        searchPlaceholder="Search prompts and tags…"
      />

      {filtered.length === 0 ? (
        <div className="text-center py-32">
          <p className="text-white/50 text-xl font-light">No prompts match that search.</p>
        </div>
      ) : (
        <ul
          className={
            density === 'compact'
              ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 list-none p-0'
              : 'grid grid-cols-1 md:grid-cols-2 gap-6 list-none p-0'
          }
        >
          {filtered.map((prompt) => (
            <li
              key={prompt.slug}
              className={`group h-full flex flex-col rounded-2xl bg-white/5 border border-white/10 transition-colors hover:border-white/30 ${density === 'compact' ? 'p-4' : 'p-6'}`}
            >
              <div className="flex items-center justify-between mb-4">
                <Badge variant="secondary">{prompt.category}</Badge>
                <Sparkles size={16} className="text-white/20 group-hover:text-[var(--color-primary)] transition-colors" aria-hidden="true" />
              </div>

              <h3 className="font-headline font-black text-white mb-2 uppercase tracking-wider">
                <Link
                  to={`/prompts/${prompt.slug}`}
                  className="rounded hover:text-[var(--color-primary)] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-primary)]"
                >
                  {prompt.title}
                </Link>
              </h3>

              {density === 'comfortable' && (
                <>
                  <p className="text-sm text-white/50 leading-relaxed mb-6 flex-1">
                    {prompt.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {prompt.tags.map((tag) => (
                      <span key={tag} className="text-[9px] font-bold uppercase tracking-widest text-white/30 bg-white/5 px-2 py-1 rounded-full">
                        {tag}
                      </span>
                    ))}
                  </div>
                </>
              )}

              <div className={`flex items-center justify-between gap-4 border-t border-white/5 ${density === 'compact' ? 'pt-3 mt-auto' : 'pt-4'}`}>
                <CopyButton
                  value={prompt.body}
                  label="Copy prompt"
                  title={`Copy the ${prompt.title} prompt`}
                />
                <Link
                  to={`/prompts/${prompt.slug}`}
                  className="font-headline flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-white/40 hover:text-[var(--color-primary)] transition-colors rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-primary)]"
                >
                  Read
                  <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </Link>
              </div>
            </li>
          ))}
        </ul>
      )}
    </PageShell>
  )
}

export default PromptLibraryPage
