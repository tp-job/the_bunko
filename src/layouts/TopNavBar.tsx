import type { FC } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { HelpCircle } from 'lucide-react'
import GlobalSearch from '../components/GlobalSearch'

const pageTitles: Record<string, string> = {
  '/dashboard': 'Dashboard',
  '/library': 'Skill Library',
  '/prompts': 'Prompts',
  '/rules': 'Rules',
  '/docs': 'Documentation',
  '/settings': 'Settings',
  '/help': 'Help',
}

const TopNavBar: FC = () => {
  const location = useLocation()
  const title = pageTitles[location.pathname] ?? 'The Bunko'

  return (
    <header
      className="fixed top-0 right-0 left-64 h-20 z-40 flex justify-between items-center px-8 border-b border-white/5"
      style={{
        backgroundColor: 'rgba(14,14,14,0.6)',
        backdropFilter: 'blur(24px)',
        boxShadow: '0 20px 40px rgba(0,0,0,0.6)',
      }}
    >
      <span className="font-headline font-black text-white text-lg tracking-tight uppercase">
        {title}
      </span>

      <div className="flex items-center gap-4">
        <GlobalSearch />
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
