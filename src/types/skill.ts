/** `Hub` plus the five realm folders of the agent-skill repository. */
export type SkillCategory = 'Hub' | 'Core' | 'Design' | 'Web' | 'Stack' | 'Knowledge'

export const skillCategories: SkillCategory[] = ['Hub', 'Core', 'Design', 'Web', 'Stack', 'Knowledge']

export interface Skill {
  /** URL slug and skill folder name — /library/:id */
  id: string
  title: string
  category: SkillCategory
  /** Material Symbols ligature name. */
  icon: string
  /** Short description of what the skill does. */
  summary: string
  /** Example phrases that lead the agent to this skill. */
  triggers: string[]
  /** What the skill deliberately leaves to others. */
  notFor: string
  /** Set on a specialist: the hub that opens it. Absent when the plugin loads it directly. */
  hub?: string
  tags: string[]
  version: string
  /** Date the SKILL.md first appeared in the source repository. */
  dateAdded: string
  /** Path inside the source repository. */
  path: string
  sourceUrl: string
  /** Slash command that opens it (the hub's command, for a specialist). */
  command: string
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
