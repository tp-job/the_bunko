import type { FC } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { HelpCircle, Menu } from 'lucide-react'
import { SiGithub } from 'react-icons/si'
import GlobalSearch from '../components/GlobalSearch'
import { headerNav, sectionFor } from './navConfig'

const pageTitles: Record<string, string> = {
  '/dashboard': 'Dashboard',
  '/plugin': 'Plugin',
  '/library': 'Skills',
  '/prompts': 'Prompts',
  '/tools': 'Tools',
  '/rules': 'Rules',
  '/docs': 'Documentation',
  '/settings': 'Settings',
  '/help': 'Help',
}

interface TopNavBarProps {
  onMenuClick: () => void
}

const TopNavBar: FC<TopNavBarProps> = ({ onMenuClick }) => {
  const location = useLocation()
  const activeSection = sectionFor(location.pathname)
  const title = pageTitles[location.pathname] ?? 'The Bunko'

  return (
    <header
      className="fixed top-0 right-0 left-0 lg:left-64 h-20 z-30 flex justify-between items-center gap-3 px-4 sm:px-8 border-b border-white/5"
      style={{
        backgroundColor: 'rgba(14,14,14,0.6)',
        backdropFilter: 'blur(24px)',
        boxShadow: '0 20px 40px rgba(0,0,0,0.6)',
      }}
    >
      <div className="flex items-center gap-5 2xl:gap-8 min-w-0">
        {/* Mobile: hamburger + current page title */}
        <div className="flex items-center gap-3 lg:hidden min-w-0">
          <button
            type="button"
            onClick={onMenuClick}
            aria-label="Open menu"
            aria-controls="mobile-sidebar"
            className="flex-shrink-0 p-2 -ml-2 rounded-lg text-white/60 hover:text-white hover:bg-white/5 transition-colors"
          >
            <Menu size={20} aria-hidden="true" />
          </button>
          <span className="font-headline font-black text-white text-lg tracking-tight truncate">
            {title}
          </span>
        </div>

        {/* Desktop: brand + tier-1 primary nav */}
        <Link to="/dashboard" className="hidden lg:flex items-center gap-2.5 flex-shrink-0">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: 'var(--color-primary)' }}>
            <span className="font-headline text-lg font-black" style={{ color: 'var(--color-on-primary)' }}>文</span>
          </div>
          <span className="hidden xl:inline font-headline text-lg font-black text-white tracking-tight whitespace-nowrap">The Bunko</span>
        </Link>

        <nav className="hidden lg:flex items-center gap-4 2xl:gap-6">
          {headerNav.map((item) => {
            const isActive = sectionFor(item.to) === activeSection
            return (
              <Link
                key={item.to}
                to={item.to}
                aria-current={isActive ? 'page' : undefined}
                className={`text-sm whitespace-nowrap transition-colors rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-primary)] ${
                  isActive ? 'text-white font-medium' : 'text-white/50 hover:text-white'
                }`}
              >
                {item.label}
              </Link>
            )
          })}
        </nav>
      </div>

      <div className="flex items-center gap-2 sm:gap-4 flex-shrink-0">
        <GlobalSearch />
        <a
          href="https://github.com/tp-job/the_bunko"
          target="_blank"
          rel="noreferrer"
          className="hidden sm:flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-bold transition-colors"
          style={{ backgroundColor: 'white', color: '#111' }}
        >
          <SiGithub size={14} aria-hidden="true" />
          <span className="sr-only 2xl:not-sr-only">GitHub</span>
        </a>
        <Link
          to="/help"
          title="Help"
          aria-label="Help"
          className="text-white/40 hover:text-[var(--color-primary)] transition-all p-2 rounded-lg hover:bg-white/5 active:scale-95 duration-200"
        >
          <HelpCircle size={20} />
        </Link>
      </div>
    </header>
  )
}

export default TopNavBar
