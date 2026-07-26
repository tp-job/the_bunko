import { type FC, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { X } from 'lucide-react'
import { knownIssues } from '../data/knownIssue_data'
import KnownIssueCard from '../components/KnownIssueCard'
import PageShell from '../layouts/PageShell'
import Breadcrumbs from '../components/Breadcrumbs'
import PageHeader from '../components/PageHeader'
import FilterBar from '../components/FilterBar'
import type { KnownIssueArea } from '../types/knownIssue'
import { usePreferences } from '../lib/preferences'

const KnownIssuesPage: FC = () => {
  const { density } = usePreferences()
  const [searchParams, setSearchParams] = useSearchParams()
  const activeArea = searchParams.get('area') as KnownIssueArea | null
  const [search, setSearch] = useState('')

  const clearArea = () => {
    const next = new URLSearchParams(searchParams)
    next.delete('area')
    setSearchParams(next)
  }

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase()
    return knownIssues.filter((issue) => {
      if (activeArea && issue.area !== activeArea) return false
      if (!query) return true
      return (
        issue.title.toLowerCase().includes(query) ||
        issue.description.toLowerCase().includes(query) ||
        issue.id.includes(query) ||
        issue.tags.some((tag) => tag.includes(query))
      )
    })
  }, [activeArea, search])

  return (
    <PageShell width="wide">
      <Breadcrumbs trail={[{ label: 'Known Issues' }]} />

      <PageHeader
        badge="Library"
        meta={`${knownIssues.length} Documented`}
        title={<>Known <span className="text-[var(--color-primary)]">Issues</span></>}
        description="Gotchas, workarounds, and limitations worth knowing before you hit them yourself — read them or copy the write-up straight into your own notes."
      />

      {activeArea && (
        <button
          type="button"
          onClick={clearArea}
          className="font-headline inline-flex items-center gap-2 mb-6 px-3 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-widest transition-colors hover:bg-white/10"
          style={{ backgroundColor: 'rgba(230,253,84,0.1)', color: 'var(--color-primary)' }}
        >
          {activeArea}
          <X size={12} aria-hidden="true" />
        </button>
      )}

      <FilterBar
        search={search}
        onSearchChange={setSearch}
        searchLabel="Search known issues"
        searchPlaceholder="Search known issues and tags…"
      />

      {filtered.length === 0 ? (
        <div className="text-center py-32">
          <p className="text-white/50 text-xl font-light">
            {knownIssues.length === 0 ? 'Nothing documented yet.' : 'No known issues match that search.'}
          </p>
        </div>
      ) : (
        <div
          className={
            density === 'compact'
              ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4'
              : 'grid grid-cols-1 md:grid-cols-2 gap-6'
          }
        >
          {filtered.map((issue) => (
            <KnownIssueCard key={issue.id} issue={issue} density={density} />
          ))}
        </div>
      )}
    </PageShell>
  )
}

export default KnownIssuesPage
