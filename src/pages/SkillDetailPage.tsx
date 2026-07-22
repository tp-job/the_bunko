import type { FC } from 'react'
import { useParams, Link, Navigate } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import { getSkill } from '../data/skill_data'
import AgentDetailContent from '../components/AgentDetailContent'

const SkillDetailPage: FC = () => {
  const { id } = useParams<{ id: string }>()
  const skill = getSkill(id)

  if (!skill) {
    return <Navigate to="/library" replace />
  }

  return (
    <div className="relative flex flex-col min-h-screen pb-20 overflow-x-hidden" style={{ backgroundColor: 'var(--color-background)' }}>
      <div className="px-8 md:px-12 w-full max-w-6xl mx-auto z-20 pt-12">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-[10px] font-headline uppercase tracking-[0.2em] text-white/40">
          <Link to="/dashboard" className="hover:text-primary transition-colors rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-primary)]">
            The Bunko
          </Link>
          <ChevronRight size={10} aria-hidden="true" />
          <Link to="/library" className="hover:text-primary transition-colors rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-primary)]">
            Skills
          </Link>
          <ChevronRight size={10} aria-hidden="true" />
          <span className="text-white" aria-current="page">{skill.title}</span>
        </nav>
      </div>

      <AgentDetailContent skill={skill} />
    </div>
  )
}

export default SkillDetailPage
