import type { FC } from 'react'
import { Link } from 'react-router-dom'
import { SiGithub } from 'react-icons/si'

const links = [
  { label: 'Plugin', to: '/plugin' },
  { label: 'Skills', to: '/library' },
  { label: 'Prompts', to: '/prompts' },
  { label: 'Rules', to: '/rules' },
  { label: 'Docs', to: '/docs' },
]

const Footer: FC = () => (
  <footer className="w-full border-t border-white/5" style={{ backgroundColor: '#0e0e0e' }}>
    <div className="flex flex-col md:flex-row justify-between items-center px-8 py-10 w-full max-w-full gap-6">
      <div className="flex items-center gap-3">
        <span className="font-headline font-black text-lg tracking-tighter text-white">
          The Bunko <span className="text-white/30 font-light">文庫</span>
        </span>
        <span className="text-white/20 text-xs">© 2026</span>
      </div>

      <div className="flex flex-wrap justify-center gap-8 items-center">
        {links.map((link) => (
          <Link
            key={link.to}
            to={link.to}
            className="font-headline text-xs uppercase tracking-widest text-white/40 hover:text-white transition-colors"
          >
            {link.label}
          </Link>
        ))}
        <a
          href="https://github.com/tp-job/the_bunko"
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-2 font-headline text-xs uppercase tracking-widest text-white/40 hover:text-white transition-colors"
        >
          <SiGithub size={14} /> GitHub
        </a>
      </div>
    </div>
  </footer>
)

export default Footer
