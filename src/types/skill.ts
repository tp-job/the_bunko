export type SkillCategory =
  | 'Frontend'
  | 'Backend'
  | 'Design'
  | 'Security'
  | 'Data'
  | 'DevOps'
  | 'Workflow'
  | 'Docs'
  | 'Meta'

export const skillCategories: SkillCategory[] = [
  'Frontend',
  'Backend',
  'Design',
  'Security',
  'Data',
  'DevOps',
  'Workflow',
  'Docs',
  'Meta',
]

export interface Skill {
  /** URL slug and skill directory name — /library/:id */
  id: string
  title: string
  /** The `description` frontmatter field: what the skill does and when it triggers. */
  description: string
  category: SkillCategory
  /** Material Symbols ligature name. */
  icon: string
  featured?: boolean
  dateAdded: string
  author: string
  tags: string[]
  language?: string
  version?: string
  /** Path the file takes inside a project, e.g. `.claude/skills/<id>/SKILL.md`. */
  path: string
  /** The complete SKILL.md source, frontmatter included — this is what gets copied. */
  content: string
  /** The markdown body without frontmatter, for preview rendering. */
  body: string
}

export interface StatData {
  label: string
  value: string
  /** A real, computed detail — never a fabricated trend. */
  meta: string
  icon: string
  color: 'primary' | 'secondary' | 'error'
}

export interface ChartDataPoint {
  month: string
  skills: number
  prompts: number
}

export interface CategoryDataPoint {
  name: string
  value: number
  color: string
}
