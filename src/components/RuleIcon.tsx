import type { FC } from 'react'
import { Code2, Database, GitBranch, ShieldCheck, Workflow } from 'lucide-react'
import type { RuleSet, RuleSeverity } from '../types/rule'

const iconMap = { Code2, GitBranch, ShieldCheck, Database, Workflow }

interface RuleIconProps {
  name: RuleSet['icon']
  size?: number
  className?: string
}

/** Resolves the icon name stored in rule data to a lucide component. */
export const RuleIcon: FC<RuleIconProps> = ({ name, size = 20, className }) => {
  const Icon = iconMap[name]
  return <Icon size={size} className={className} aria-hidden="true" />
}

/** Accent tokens are stored as names in data so the data module stays style-free. */
// eslint-disable-next-line react-refresh/only-export-components
export const accentColor = (accent: RuleSet['accent']) => `var(--color-${accent})`

// eslint-disable-next-line react-refresh/only-export-components
export const severityBadge: Record<
  RuleSeverity,
  { label: string; variant: 'primary' | 'ghost' | 'error' }
> = {
  required: { label: 'Required', variant: 'primary' },
  recommended: { label: 'Recommended', variant: 'ghost' },
  avoid: { label: 'Avoid', variant: 'error' },
}
