import { type FC, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Search } from 'lucide-react'
import { skills } from '../data/skill_data'
import SkillCard from '../components/SkillCard'
import { skillCategories, type SkillCategory } from '../types/skill'
import { usePreferences } from '../lib/preferences'

const filters: (SkillCategory | 'All')[] = ['All', ...skillCategories]

const SkillLibraryPage: FC = () => {
  const { density } = usePreferences()
  const [searchParams, setSearchParams] = useSearchParams()
  const activeCategory = (searchParams.get('category') as SkillCategory | null) ?? 'All'
  const [search, setSearch] = useState('')

  const setActiveCategory = (category: SkillCategory | 'All') => {
    const next = new URLSearchParams(searchParams)
    if (category === 'All') next.delete('category')
    else next.set('category', category)
    setSearchParams(next)
  }

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase()
    return skills.filter((skill) => {
      if (activeCategory !== 'All' && skill.category !== activeCategory) return false
      if (!query) return true
      return (
        skill.title.toLowerCase().includes(query) ||
        skill.description.toLowerCase().includes(query) ||
        skill.id.includes(query) ||
        skill.tags.some((tag) => tag.includes(query))
      )
    })
  }, [activeCategory, search])

  return (
    <div className="px-8 md:px-12 pb-24 pt-8" style={{ backgroundColor: 'var(--color-background)' }}>
      <header className="max-w-4xl mb-12">
        <h1 className="font-headline font-black text-5xl md:text-7xl tracking-tight text-white mb-6">
          SKILL <span style={{ color: 'var(--color-primary)' }}>LIBRARY</span>
        </h1>
        <p className="font-light text-xl text-[var(--color-on-surface-variant)] leading-relaxed max-w-2xl">
          {skills.length} ready-to-use <code className="font-mono text-white/70">SKILL.md</code> files.
          Copy one into <code className="font-mono text-white/70">.claude/skills/</code> and your agent
          picks it up on the next session.
        </p>
      </header>

      {/* Filters */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-10">
        <div className="flex flex-wrap gap-2">
          {filters.map((category) => {
            const isActive = activeCategory === category
            return (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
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

        <div className="relative">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--color-on-surface-variant)' }} aria-hidden="true" />
          <input
            type="search"
            aria-label="Search skills"
            className="rounded-full py-2 pl-9 pr-5 text-sm w-60 border border-[rgba(72,72,72,0.3)] focus:outline-none focus:ring-1 focus:ring-[var(--color-primary)]/50 placeholder:text-white/30"
            placeholder="Search skills and tags…"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            style={{ backgroundColor: 'rgba(38,38,38,0.8)', color: 'white' }}
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-32">
          <p className="text-[var(--color-on-surface-variant)] text-xl font-light">
            No skills match that search.
          </p>
        </div>
      ) : (
        <div
          className={
            density === 'compact'
              ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4'
              : 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'
          }
        >
          {filtered.map((skill) => (
            <SkillCard key={skill.id} skill={skill} density={density} />
          ))}
        </div>
      )}
    </div>
  )
}

export default SkillLibraryPage
