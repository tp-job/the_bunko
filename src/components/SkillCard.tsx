import type { FC } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import type { Skill, SkillCategory } from '../types/skill'
import type { Density } from '../lib/preferences'
import { Badge } from './ui/badge'
import CopyButton from './CopyButton'

interface SkillCardProps {
  skill: Skill
  density?: Density
}

const categoryVariant: Record<SkillCategory, 'primary' | 'secondary' | 'outline' | 'error' | 'ghost'> = {
  Frontend: 'secondary',
  Backend: 'secondary',
  Design: 'secondary',
  Security: 'error',
  Data: 'ghost',
  DevOps: 'primary',
  Workflow: 'ghost',
  Docs: 'outline',
  Meta: 'primary',
}

const SkillCard: FC<SkillCardProps> = ({ skill, density = 'comfortable' }) => (
  <article
    className={`group relative rounded-xl overflow-hidden transition-all duration-500 border-b-2 border-transparent hover:border-[var(--color-primary)] flex flex-col ${density === 'compact' ? 'p-5' : 'p-8'}`}
    style={{ backgroundColor: 'var(--color-surface-container-low)' }}
  >
    <div className="absolute -right-4 -top-4 opacity-5 group-hover:opacity-10 transition-opacity pointer-events-none" aria-hidden="true">
      <span className="material-symbols-outlined" style={{ fontSize: '120px' }}>{skill.icon}</span>
    </div>

    <div className={density === 'compact' ? 'mb-4 flex-1' : 'mb-8 flex-1'}>
      {density === 'comfortable' && (
        <div className="w-12 h-12 rounded-lg flex items-center justify-center mb-6" style={{ backgroundColor: 'var(--color-surface-container-highest)' }}>
          <span className="material-symbols-outlined text-[var(--color-primary)]" aria-hidden="true">{skill.icon}</span>
        </div>
      )}
      <h3 className={`font-headline font-black text-white ${density === 'compact' ? 'text-lg mb-1' : 'text-2xl mb-2'}`}>{skill.title}</h3>
      <p className="font-mono text-[11px] text-white/30 mb-4 truncate">{skill.id}</p>
      {density === 'comfortable' && (
        <p className="text-sm font-light text-[var(--color-on-surface-variant)] leading-relaxed line-clamp-3">
          {skill.description}
        </p>
      )}
    </div>

    <div className="flex items-center justify-between gap-4">
      <Badge variant={categoryVariant[skill.category]}>{skill.category}</Badge>
      <Link
        to={`/library/${skill.id}`}
        className="font-headline flex items-center gap-2 font-bold text-sm group-hover:gap-3 transition-all rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-primary)]"
        style={{ color: 'var(--color-primary)' }}
      >
        View
        <ArrowRight size={14} aria-hidden="true" />
      </Link>
    </div>

    <div className="mt-4 pt-4 border-t border-white/5 flex items-center justify-between gap-4">
      <CopyButton
        value={skill.content}
        label="Copy SKILL.md"
        title={`Copy the ${skill.title} SKILL.md`}
      />
      <span className="font-headline text-[10px] text-[var(--color-on-surface-variant)]">v{skill.version}</span>
    </div>
  </article>
)

export default SkillCard
