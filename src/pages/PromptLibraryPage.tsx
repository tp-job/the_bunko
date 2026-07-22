import { useState, type FC } from 'react'
import { Link } from 'react-router-dom'
import { ChevronRight, Search, ArrowRight, Sparkles } from 'lucide-react'
import { Badge } from '../components/ui/badge'
import CopyButton from '../components/CopyButton'
import { prompts, promptCategories } from '../data/prompts'
import { usePreferences } from '../lib/preferences'

const PromptLibraryPage: FC = () => {
  const { density } = usePreferences()
  const [search, setSearch] = useState('')

  const categories = ['All', ...promptCategories]
  const [activeCategory, setActiveCategory] = useState('All')

  const filtered = prompts.filter((prompt) => {
    const matchCategory = activeCategory === 'All' || prompt.category === activeCategory
    const query = search.toLowerCase()
    const matchSearch =
      prompt.title.toLowerCase().includes(query) ||
      prompt.description.toLowerCase().includes(query) ||
      prompt.tags.some((tag) => tag.toLowerCase().includes(query))
    return matchCategory && matchSearch
  })

  return (
    <div className="relative flex flex-col min-h-screen pb-20" style={{ backgroundColor: 'var(--color-background)' }}>
      <div className="flex-1 px-8 md:px-16 py-12 lg:max-w-5xl mx-auto w-full font-body">

        {/* Breadcrumbs */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-[10px] font-headline uppercase tracking-[0.2em] text-white/40 mb-8">
          <Link to="/dashboard" className="hover:text-primary transition-colors rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-primary)]">
            The Bunko
          </Link>
          <ChevronRight size={10} aria-hidden="true" />
          <span className="text-white" aria-current="page">Prompts</span>
        </nav>

        {/* Hero */}
        <header className="mb-12">
          <div className="flex items-center gap-4 mb-4">
            <Badge variant="primary">Library</Badge>
            <span className="text-[10px] uppercase tracking-[0.3em] text-white/30 font-headline">
              {prompts.length} Prompts
            </span>
          </div>
          <h1 className="font-headline text-5xl md:text-6xl font-black tracking-tighter mb-6 text-white">
            Prompt <span className="text-[var(--color-primary)]">Library</span>
          </h1>
          <p className="text-xl text-white/60 font-light leading-relaxed max-w-2xl">
            Ready-to-use prompts for the tasks your agents run every day. Copy one, drop in your
            context, and go.
          </p>
        </header>

        {/* Filter & Search Row */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-10">
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className="px-4 py-2 rounded-full font-bold text-[11px] uppercase tracking-widest transition-all duration-200 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)]"
                style={{
                  fontFamily: 'Space Grotesk, sans-serif',
                  backgroundColor: activeCategory === cat ? 'var(--color-primary)' : 'rgba(38,38,38,0.8)',
                  color: activeCategory === cat ? 'var(--color-on-primary)' : 'rgba(255,255,255,0.5)',
                  border: activeCategory === cat ? 'none' : '1px solid rgba(72,72,72,0.3)',
                }}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: 'var(--color-on-surface-variant)' }} aria-hidden="true" />
            <label htmlFor="prompt-search" className="sr-only">Search prompts</label>
            <input
              id="prompt-search"
              className="rounded-full py-2 pl-9 pr-5 text-sm w-60 border border-[rgba(72,72,72,0.3)] focus:outline-none focus:ring-1 focus:ring-[var(--color-primary)]/50 placeholder:text-white/30"
              placeholder="Search prompts..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{ backgroundColor: 'rgba(38,38,38,0.8)', color: 'white' }}
            />
          </div>
        </div>

        {/* Grid */}
        {filtered.length === 0 ? (
          <div className="text-center py-32">
            <p className="text-white/50 text-xl font-light">No prompts found matching your query.</p>
          </div>
        ) : (
          <ul className={density === 'compact' ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 list-none p-0' : 'grid grid-cols-1 md:grid-cols-2 gap-6 list-none p-0'}>
            {filtered.map((prompt) => (
              <li key={prompt.slug} className={`group h-full flex flex-col rounded-2xl bg-white/5 border border-white/10 transition-colors hover:border-white/30 ${density === 'compact' ? 'p-4' : 'p-6'}`}>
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
      </div>
    </div>
  )
}

export default PromptLibraryPage
