import { useMemo, useState, type FC } from 'react'
import { ArrowUpRight } from 'lucide-react'
import PageShell from '../layouts/PageShell'
import Breadcrumbs from '../components/Breadcrumbs'
import PageHeader from '../components/PageHeader'
import CopyButton from '../components/CopyButton'
import { tools, toolHost } from '../data/tools'
import { usePreferences } from '../lib/preferences'

const ToolsPage: FC = () => {
  const { density } = usePreferences()
  const [search, setSearch] = useState('')

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase()
    if (!query) return tools
    return tools.filter(
      (tool) =>
        tool.name.toLowerCase().includes(query) ||
        tool.detail.toLowerCase().includes(query) ||
        toolHost(tool.url).toLowerCase().includes(query)
    )
  }, [search])

  return (
    <PageShell width="wide">
      <Breadcrumbs trail={[{ label: 'Tools' }]} />

      <PageHeader
        badge="Directory"
        meta={`${tools.length} Tools`}
        title={<>Tool <span className="text-[var(--color-primary)]">Directory</span></>}
        description="Libraries, UI kits, icon sets, and generators worth bookmarking. Every entry links straight to the source — nothing hosted here."
      />

      <div className="mb-10">
        <label htmlFor="tool-search" className="sr-only">Search tools</label>
        <input
          id="tool-search"
          type="search"
          className="rounded-full py-2 pl-5 pr-5 text-sm w-full sm:w-72 border border-[rgba(72,72,72,0.3)] focus:outline-none focus:ring-1 focus:ring-[var(--color-primary)]/50 placeholder:text-white/30"
          placeholder="Search tools…"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          style={{ backgroundColor: 'rgba(38,38,38,0.8)', color: 'white' }}
        />
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-32">
          <p className="text-white/50 text-xl font-light">No tools match that search.</p>
        </div>
      ) : (
        <ul
          className={
            density === 'compact'
              ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 list-none p-0'
              : 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 list-none p-0'
          }
        >
          {filtered.map((tool) => (
            <li
              key={tool.url}
              className={`group flex flex-col rounded-2xl bg-white/5 border border-white/10 transition-colors hover:border-white/30 ${density === 'compact' ? 'p-4' : 'p-5'}`}
            >
              <div className="flex items-start justify-between gap-3 mb-2">
                <h3 className="font-headline font-black text-white leading-snug">
                  <a
                    href={tool.url}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded hover:text-[var(--color-primary)] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-primary)]"
                  >
                    {tool.name}
                  </a>
                </h3>
                <a
                  href={tool.url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Open ${tool.name} in a new tab`}
                  className="flex-shrink-0 text-white/20 group-hover:text-[var(--color-primary)] transition-colors rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)]"
                >
                  <ArrowUpRight size={18} aria-hidden="true" />
                </a>
              </div>

              {density === 'comfortable' && (
                <p className="text-sm text-white/50 leading-relaxed mb-4 flex-1">
                  {tool.detail}
                </p>
              )}

              <div className="flex items-center justify-between gap-4 pt-3 mt-auto border-t border-white/5">
                <span className="font-mono text-[10px] text-white/30 truncate">
                  {toolHost(tool.url)}
                </span>
                <CopyButton
                  value={tool.url}
                  variant="icon"
                  title={`Copy the ${tool.name} link`}
                />
              </div>
            </li>
          ))}
        </ul>
      )}
    </PageShell>
  )
}

export default ToolsPage
