import { type FC, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { X } from 'lucide-react'
import { activeSkills, skills } from '../data/skill_data'
import SkillCard from '../components/SkillCard'
import PageShell from '../layouts/PageShell'
import Breadcrumbs from '../components/Breadcrumbs'
import PageHeader from '../components/PageHeader'
import FilterBar from '../components/FilterBar'
import type { SkillCategory } from '../types/skill'
import { usePreferences } from '../lib/preferences'

const SkillLibraryPage: FC = () => {
  const { density } = usePreferences()
  const [searchParams, setSearchParams] = useSearchParams()
  const activeCategory = searchParams.get('category') as SkillCategory | null
  const [search, setSearch] = useState('')

  const clearCategory = () => {
    const next = new URLSearchParams(searchParams)
    next.delete('category')
    setSearchParams(next)
  }

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase()
    return skills.filter((skill) => {
      if (activeCategory && skill.category !== activeCategory) return false
      if (!query) return true
      return (
        skill.title.toLowerCase().includes(query) ||
        skill.summary.toLowerCase().includes(query) ||
        skill.triggers.some((phrase) => phrase.toLowerCase().includes(query)) ||
        skill.id.includes(query) ||
        skill.tags.some((tag) => tag.includes(query))
      )
    })
  }, [activeCategory, search])

  return (
    <PageShell width="wide">
      <Breadcrumbs trail={[{ label: 'Skills' }]} />

      <PageHeader
        badge="Library"
        meta={`${skills.length} Skills`}
        title={<>Skill <span className="text-[var(--color-primary)]">Library</span></>}
        description={
          <>
            A short summary of every skill in the agent-skill plugin. {activeSkills.length} load directly
            and {skills.length - activeSkills.length} open through a hub.{' '}
            <Link to="/plugin" className="text-white/80 hover:text-[var(--color-primary)] underline underline-offset-2">
              Install the plugin
            </Link>{' '}
            to get them all.
          </>
        }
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
        searchLabel="Search skills"
        searchPlaceholder="Search skills and tags…"
      />

      {filtered.length === 0 ? (
        <div className="text-center py-32">
          <p className="text-white/50 text-xl font-light">No skills match that search.</p>
        </div>
      ) : (
        <div
          className={
            density === 'compact'
              ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4'
              : 'grid grid-cols-1 md:grid-cols-2 gap-6'
          }
        >
          {filtered.map((skill) => (
            <SkillCard key={skill.id} skill={skill} density={density} />
          ))}
        </div>
      )}
    </PageShell>
  )
}

export default SkillLibraryPage
