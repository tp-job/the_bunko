import type { FC } from 'react'
import { useParams, Navigate } from 'react-router-dom'
import { getKnownIssue } from '../data/knownIssue_data'
import KnownIssueDetailContent from '../components/KnownIssueDetailContent'
import PageShell from '../layouts/PageShell'
import Breadcrumbs from '../components/Breadcrumbs'

const KnownIssueDetailPage: FC = () => {
  const { id } = useParams<{ id: string }>()
  const issue = getKnownIssue(id)

  if (!issue) {
    return <Navigate to="/known-issues" replace />
  }

  return (
    <PageShell width="wide">
      <Breadcrumbs trail={[{ label: 'Known Issues', to: '/known-issues' }, { label: issue.title }]} />
      <KnownIssueDetailContent issue={issue} />
    </PageShell>
  )
}

export default KnownIssueDetailPage
