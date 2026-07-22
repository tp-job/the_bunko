import { useEffect, useState, type FC } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { LayoutDashboard, BookOpen, Settings, HelpCircle, Brain, Sparkles, ScrollText, ChevronDown, GitBranch } from 'lucide-react'
import { RuleIcon } from '../components/RuleIcon'
import { ruleSets } from '../data/rules'

interface NavItem {
  label: string
  icon: React.ReactNode
  to: string
}

const mainNav: NavItem[] = [
  { label: 'Dashboard', icon: <LayoutDashboard size={18} />, to: '/dashboard' },
  { label: 'Skill Library', icon: <BookOpen size={18} />, to: '/library' },
  { label: 'Prompts', icon: <Sparkles size={18} />, to: '/prompts' },
  { label: 'Security', icon: <Brain size={18} />, to: '/library?category=Security' },
]

const generalNav: NavItem[] = [
  { label: 'Documentation', icon: <BookOpen size={18} />, to: '/docs' },
  { label: 'Settings', icon: <Settings size={18} />, to: '/settings' },
  { label: 'Help', icon: <HelpCircle size={18} />, to: '/help' },
]

const SideNavBar: FC = () => {
  const location = useLocation()
  const isRulesRoute = location.pathname.startsWith('/rules')
  const [rulesOpen, setRulesOpen] = useState(isRulesRoute)

  // Reveal the sub-menu when navigating into it from elsewhere (e.g. a card link).
  useEffect(() => {
    if (isRulesRoute) setRulesOpen(true)
  }, [isRulesRoute])

  return (
    <aside className="fixed left-0 top-0 h-full w-64 z-50 flex flex-col border-r border-white/5"
      style={{ backgroundColor: '#0e0e0e' }}>
      {/* Logo */}
      <div className="px-6 py-8 flex items-center gap-3">
        <div className="w-9 h-9 rounded-xl flex items-center justify-center"
          style={{ backgroundColor: 'var(--color-primary)' }}>
          <span className="text-2xl font-black" style={{ color: 'var(--color-on-primary)', fontFamily: 'Space Grotesk, sans-serif' }}>文</span>
        </div>
        <div>
          <h1 className="text-lg font-black text-white tracking-tighter leading-none" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
            The Bunko
          </h1>
          <p className="font-bold uppercase tracking-widest text-[9px] mt-0.5" style={{ color: 'var(--color-primary)', opacity: 0.6, fontFamily: 'Space Grotesk, sans-serif' }}>
            文庫 AGENT OS
          </p>
        </div>
      </div>

      {/* Scrollable Nav */}
      <div className="flex-1 overflow-y-auto px-3 pb-4" style={{ msOverflowStyle: 'none', scrollbarWidth: 'none' }}>
        {/* Main Menu */}
        <div className="mb-6">
          <div className="flex items-center justify-between px-3 mb-2">
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/30" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              Main Menu
            </span>
          </div>
          <nav className="space-y-1">
            {mainNav.map((item) => {
              const currentParams = new URLSearchParams(location.search)
              const currentCategory = currentParams.get('category')
              
              const itemUrl = new URL(item.to, 'http://localhost')
              const itemCategory = itemUrl.searchParams.get('category')
              
              let isActive = false
              if (location.pathname === '/dashboard') {
                isActive = item.to === '/dashboard'
              } else if (location.pathname.startsWith('/prompts')) {
                isActive = item.to === '/prompts'
              } else if (location.pathname.startsWith('/library')) {
                if (currentCategory) {
                  isActive = itemCategory === currentCategory
                } else {
                  isActive = item.to === '/library'
                }
              }

              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={`flex items-center gap-3 py-2.5 px-3 rounded-lg transition-all duration-200 active:translate-x-1
                    ${isActive
                      ? 'text-[var(--color-primary)] bg-[#131313] border-l-2 border-[var(--color-primary)]'
                      : 'text-white/40 hover:bg-[#131313] hover:text-white'
                    }`}
                >
                  <span className="flex-shrink-0">{item.icon}</span>
                  <span className="font-bold uppercase tracking-widest text-[11px]" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                    {item.label}
                  </span>
                </NavLink>
              )
            })}

            {/* Rules — parent link plus a disclosure for its sub-pages */}
            <div>
              <div className={`flex items-center rounded-lg transition-all duration-200
                ${isRulesRoute
                  ? 'text-[var(--color-primary)] bg-[#131313] border-l-2 border-[var(--color-primary)]'
                  : 'text-white/40 hover:bg-[#131313] hover:text-white'
                }`}
              >
                <NavLink
                  to="/rules"
                  end
                  className="flex items-center gap-3 py-2.5 px-3 flex-1 rounded-lg active:translate-x-1 transition-transform focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--color-primary)]"
                >
                  <span className="flex-shrink-0"><ScrollText size={18} /></span>
                  <span className="font-bold uppercase tracking-widest text-[11px]" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                    Rules
                  </span>
                </NavLink>
                <button
                  type="button"
                  onClick={() => setRulesOpen((open) => !open)}
                  aria-expanded={rulesOpen}
                  aria-controls="rules-submenu"
                  aria-label={rulesOpen ? 'Collapse Rules sub-menu' : 'Expand Rules sub-menu'}
                  className="p-2 mr-1 rounded-lg text-current hover:text-white focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--color-primary)]"
                >
                  <ChevronDown
                    size={14}
                    className={`transition-transform duration-200 ${rulesOpen ? 'rotate-180' : ''}`}
                    aria-hidden="true"
                  />
                </button>
              </div>

              {rulesOpen && (
                <ul id="rules-submenu" className="mt-1 ml-5 pl-3 border-l border-white/10 space-y-0.5 list-none">
                  {ruleSets.map((set) => (
                    <li key={set.slug}>
                      <NavLink
                        to={`/rules/${set.slug}`}
                        className={({ isActive }) => `flex items-center gap-2.5 py-2 px-3 rounded-lg transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--color-primary)]
                          ${isActive
                            ? 'text-[var(--color-primary)] bg-[#131313]'
                            : 'text-white/35 hover:bg-[#131313] hover:text-white'
                          }`}
                      >
                        <RuleIcon name={set.icon} size={14} />
                        <span className="font-bold uppercase tracking-widest text-[10px]" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                          {set.navLabel}
                        </span>
                      </NavLink>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </nav>
        </div>

        {/* General */}
        <div className="mb-6">
          <div className="flex items-center justify-between px-3 mb-2">
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/30" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              General
            </span>
          </div>
          <nav className="space-y-1">
            {generalNav.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className="flex items-center gap-3 text-white/40 py-2.5 px-3 hover:bg-[#131313] hover:text-white rounded-lg transition-all duration-200"
              >
                <span className="flex-shrink-0">{item.icon}</span>
                <span className="font-bold uppercase tracking-widest text-[11px]" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                  {item.label}
                </span>
              </NavLink>
            ))}
          </nav>
        </div>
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
  )
}

export default SideNavBar
