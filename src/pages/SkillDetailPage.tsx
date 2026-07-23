import type { FC } from 'react'
import { useParams, Navigate } from 'react-router-dom'
import { getSkill } from '../data/skill_data'
import AgentDetailContent from '../components/AgentDetailContent'
import PageShell from '../layouts/PageShell'
import Breadcrumbs from '../components/Breadcrumbs'

const SkillDetailPage: FC = () => {
  const { id } = useParams<{ id: string }>()
  const skill = getSkill(id)

  if (!skill) {
    return <Navigate to="/library" replace />
  }

  return (
    <PageShell width="wide">
      <Breadcrumbs trail={[{ label: 'Skills', to: '/library' }, { label: skill.title }]} />
      <AgentDetailContent skill={skill} />
    </PageShell>
  )
}

export default SkillDetailPage
