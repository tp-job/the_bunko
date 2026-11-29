export type RuleSeverity = 'required' | 'recommended' | 'avoid'

export interface Rule {
  id: string
  title: string
  severity: RuleSeverity
  description: string
  /** Optional illustrative snippet rendered in a code block. */
  example?: {
    label: string
    code: string
  }
}

export interface RuleSection {
  id: string
  title: string
  summary: string
  rules: Rule[]
}

export interface RuleSet {
  /** URL slug — /rules/:slug */
  slug: string
  title: string
  /** Short label used in the sidebar. */
  navLabel: string
  tagline: string
  description: string
  /** lucide-react icon name, resolved in the UI layer. */
  icon: 'Code2' | 'GitBranch' | 'ShieldCheck' | 'Database' | 'Workflow'
  accent: 'primary' | 'secondary' | 'error'
  sections: RuleSection[]
}
