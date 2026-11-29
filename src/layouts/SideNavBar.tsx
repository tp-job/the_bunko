import { type FC, type ReactNode } from 'react'
import { NavLink, useLocation, useSearchParams } from 'react-router-dom'
import { BookOpen, Settings, HelpCircle, GitBranch, X, LayoutGrid, Bug } from 'lucide-react'
import { RuleIcon } from '../components/RuleIcon'
import { ruleSets } from '../data/rules'
import { skills } from '../data/skill_data'
import { prompts } from '../data/prompts'
import { tools } from '../data/tools'
import { knownIssues } from '../data/knownIssue_data'
import { headerNav, sectionFor } from './navConfig'

interface SideNavBarProps {
  /** Whether the mobile drawer is open. Ignored at the `lg` breakpoint and up, where the sidebar is always visible. */
  open: boolean
  onClose: () => void
}

const skillCategoryCounts = skills.reduce<Record<string, number>>((acc, s) => {
  acc[s.category] = (acc[s.category] ?? 0) + 1
  return acc
}, {})

const promptCategoryCounts = prompts.reduce<Record<string, number>>((acc, p) => {
  acc[p.category] = (acc[p.category] ?? 0) + 1
  return acc
}, {})

const docsToc = [
  { label: 'How to use it', to: '/docs#how-to-use-it' },
  { label: 'Project structure', to: '/docs#project-structure' },
  { label: 'Adding a new skill', to: '/docs#adding-a-skill' },
  { label: 'Built with', to: '/docs#built-with' },
  { label: 'Deploying this site', to: '/docs#deploying' },
]

const pluginToc = [
  { label: 'Install', to: '/plugin#install' },
  { label: 'Use', to: '/plugin#use' },
  { label: 'Update', to: '/plugin#update' },
  { label: 'Other routes', to: '/plugin#other-routes' },
  { label: 'Troubleshooting', to: '/plugin#troubleshooting' },
]

const generalLinks = [
  { label: 'Documentation', to: '/docs', icon: <BookOpen size={16} /> },
  { label: 'Settings', to: '/settings', icon: <Settings size={16} /> },
  { label: 'Help', to: '/help', icon: <HelpCircle size={16} /> },
]

interface NavGroupProps {
  heading: string
  children: ReactNode
}

const NavGroup: FC<NavGroupProps> = ({ heading, children }) => (
  <div className="mb-8">
    <h3 className="text-[11px] uppercase tracking-widest text-white/30 font-bold mb-4 px-3">
      {heading}
    </h3>
    <ul className="space-y-1 list-none p-0 m-0">{children}</ul>
  </div>
)

const navItemClass = (active: boolean) =>
  `flex items-center justify-between gap-2 px-3 py-2 rounded-md text-sm transition-colors ${
    active ? 'bg-[#1f1f1f] text-white font-medium' : 'text-white/50 hover:text-white hover:bg-[#171717]'
  }`

/** Category list with counts — the contextual sidebar for Skills and Prompts. */
const CategoryNav: FC<{
  basePath: string
  allLabel: string
  counts: Record<string, number>
  activeCategory: string | null
}> = ({ basePath, allLabel, counts, activeCategory }) => (
  <NavGroup heading="Browse by category">
    <li>
      <NavLink to={basePath} className={navItemClass(!activeCategory)} end>
        {allLabel}
      </NavLink>
    </li>
    {Object.entries(counts)
      .sort(([, a], [, b]) => b - a)
      .map(([category, count]) => (
        <li key={category}>
          <NavLink to={`${basePath}?category=${encodeURIComponent(category)}`} className={navItemClass(activeCategory === category)}>
            {category}
            <span className="text-[10px] text-white/30 font-mono">{count}</span>
          </NavLink>
        </li>
      ))}
  </NavGroup>
)

const RulesNav: FC = () => (
  <NavGroup heading="Rule sets">
    <li>
      <NavLink to="/rules" end className={navItemClass(false)}>
        All Rules
      </NavLink>
    </li>
    {ruleSets.map((set) => (
      <li key={set.slug}>
        <NavLink
          to={`/rules/${set.slug}`}
          className={({ isActive }) => `${navItemClass(isActive)} gap-3`}
        >
          <span className="flex items-center gap-3">
            <RuleIcon name={set.icon} size={15} />
            {set.navLabel}
          </span>
          <span className="text-[10px] text-white/30 font-mono">
            {set.sections.reduce((n, s) => n + s.rules.length, 0)}
          </span>
        </NavLink>
      </li>
    ))}
  </NavGroup>
)

const ToolsNav: FC = () => (
  <NavGroup heading="Directory">
    <li>
      <NavLink to="/tools" end className={navItemClass(true)}>
        <span className="flex items-center gap-3">
          <LayoutGrid size={15} />
          All Tools
        </span>
        <span className="text-[10px] text-white/30 font-mono">{tools.length}</span>
      </NavLink>
    </li>
  </NavGroup>
)

const KnownIssuesNav: FC = () => (
  <NavGroup heading="Library">
    <li>
      <NavLink to="/known-issues" end className={({ isActive }) => `${navItemClass(isActive)} gap-3`}>
        <span className="flex items-center gap-3">
          <Bug size={15} />
          All Known Issues
        </span>
        <span className="text-[10px] text-white/30 font-mono">{knownIssues.length}</span>
      </NavLink>
    </li>
  </NavGroup>
)

const PageToc: FC<{ items: { label: string; to: string }[] }> = ({ items }) => (
  <NavGroup heading="On this page">
    {items.map((item) => (
      <li key={item.to}>
        <a href={item.to} className={`${navItemClass(false)} block`}>
          {item.label}
        </a>
      </li>
    ))}
  </NavGroup>
)

const GeneralNav: FC = () => (
  <NavGroup heading="General">
    {generalLinks.map((item) => (
      <li key={item.to}>
        <NavLink to={item.to} className={({ isActive }) => `${navItemClass(isActive)} gap-3`}>
          <span className="flex items-center gap-3">
            {item.icon}
            {item.label}
          </span>
        </NavLink>
      </li>
    ))}
  </NavGroup>
)

const SideNavBar: FC<SideNavBarProps> = ({ open, onClose }) => {
  const location = useLocation()
  const [searchParams] = useSearchParams()
  const section = sectionFor(location.pathname)
  const activeCategory = searchParams.get('category')

  const contextualContent = () => {
    switch (section) {
      case 'library':
        return <CategoryNav basePath="/library" allLabel="All Skills" counts={skillCategoryCounts} activeCategory={activeCategory} />
      case 'prompts':
        return <CategoryNav basePath="/prompts" allLabel="All Prompts" counts={promptCategoryCounts} activeCategory={activeCategory} />
      case 'rules':
        return <RulesNav />
      case 'tools':
        return <ToolsNav />
      case 'known-issues':
        return <KnownIssuesNav />
      case 'docs':
        return <PageToc items={docsToc} />
      case 'plugin':
        return <PageToc items={pluginToc} />
      default:
        return <GeneralNav />
    }
  }

  return (
    <>
      {/* Backdrop — mobile drawer only */}
      {open && (
        <div
          className="fixed inset-0 z-40 bg-black/60 lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside
        className="mobile-drawer fixed left-0 top-0 h-full w-64 z-50 flex flex-col border-r border-white/5"
        style={{ backgroundColor: '#0e0e0e', transform: `translateX(${open ? '0' : '-100%'})` }}
        aria-hidden={!open}
        id="mobile-sidebar"
      >
        {/* Drawer header — mobile only; desktop identity lives in the top header */}
        <div className="lg:hidden px-6 py-6 flex items-center gap-3 border-b border-white/5">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
            style={{ backgroundColor: 'var(--color-primary)' }}>
            <span className="text-lg font-black" style={{ color: 'var(--color-on-primary)' }}>文</span>
          </div>
          <span className="text-base font-black text-white tracking-tighter flex-1">The Bunko</span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="flex-shrink-0 p-2 -mr-2 rounded-lg text-white/40 hover:text-white hover:bg-white/5 transition-colors"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable content */}
        <div className="flex-1 overflow-y-auto px-3 pt-6 pb-4" style={{ msOverflowStyle: 'none', scrollbarWidth: 'none' }}>
          {/* Tier 1: primary sections — mobile only, since the header carries these at lg+ */}
          <div className="lg:hidden">
            <NavGroup heading="Menu">
              {headerNav.map((item) => (
                <li key={item.to}>
                  <NavLink to={item.to} className={({ isActive }) => navItemClass(isActive && sectionFor(item.to) === section)}>
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </NavGroup>
          </div>

          {/* Tier 2: contextual sub-nav for the active section */}
          {contextualContent()}
        </div>

        {/* Sidebar Footer */}
        <div className="px-4 pb-6 pt-2">
          <a
            href="https://github.com/tp-job/the_bunko"
            target="_blank"
            rel="noreferrer"
            className="flex items-center justify-between p-3 rounded-xl border border-white/5 hover:bg-white/5 hover:border-white/10 transition-colors"
            style={{ backgroundColor: 'rgba(38,38,38,0.3)' }}
          >
            <span className="flex items-center gap-2 text-white/50 text-[10px] font-bold uppercase tracking-widest">
              <GitBranch size={16} />
              Source
            </span>
            <span className="text-[10px] text-white/30 font-mono">tp-job/the_bunko</span>
          </a>
        </div>
      </aside>
    </>
  )
}

export default SideNavBar
