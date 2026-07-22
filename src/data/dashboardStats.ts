import type { StatData, ChartDataPoint, CategoryDataPoint } from '../types/skill'
import { skills } from './skill_data'
import { prompts } from './prompts'
import { ruleSets } from './rules'

/**
 * Everything here is computed from the actual content in src/data — no
 * fabricated trend percentages or invented "user" metrics. Numbers change
 * exactly when a skill, prompt, or rule is added, edited, or removed.
 */

const totalRules = ruleSets.reduce(
  (total, set) => total + set.sections.reduce((n, section) => n + section.rules.length, 0),
  0
)

const DAY_MS = 24 * 60 * 60 * 1000

function addedWithinDays(dateAdded: string, days: number, now: Date): boolean {
  const added = new Date(`${dateAdded}T00:00:00`)
  if (Number.isNaN(added.getTime())) return false
  return (now.getTime() - added.getTime()) / DAY_MS <= days
}

export function computeDashboardStats(now = new Date()): StatData[] {
  const skillCategoryCount = new Set(skills.map((s) => s.category)).size
  const promptCategoryCount = new Set(prompts.map((p) => p.category)).size
  const addedLast30d =
    skills.filter((s) => addedWithinDays(s.dateAdded, 30, now)).length +
    prompts.filter((p) => addedWithinDays(p.dateAdded, 30, now)).length

  return [
    { label: 'Skills', value: String(skills.length), meta: `${skillCategoryCount} categories`, icon: 'bolt', color: 'primary' },
    { label: 'Prompts', value: String(prompts.length), meta: `${promptCategoryCount} categories`, icon: 'edit_note', color: 'secondary' },
    { label: 'Rules', value: String(totalRules), meta: `${ruleSets.length} rule sets`, icon: 'gavel', color: 'primary' },
    { label: 'Added (30d)', value: String(addedLast30d), meta: 'skills + prompts', icon: 'trending_up', color: addedLast30d > 0 ? 'primary' : 'error' },
  ]
}

const monthLabel = (key: string) => {
  const [year, month] = key.split('-').map(Number)
  return new Date(year, month - 1, 1).toLocaleDateString('en-US', { month: 'short' })
}

/** One bar per calendar month actually present across skills + prompts, oldest first. */
export function computeMonthlyAdditions(): ChartDataPoint[] {
  const buckets = new Map<string, { skills: number; prompts: number }>()

  const bump = (dateAdded: string, kind: 'skills' | 'prompts') => {
    const key = dateAdded.slice(0, 7)
    if (!key) return
    const bucket = buckets.get(key) ?? { skills: 0, prompts: 0 }
    bucket[kind] += 1
    buckets.set(key, bucket)
  }

  skills.forEach((s) => bump(s.dateAdded, 'skills'))
  prompts.forEach((p) => bump(p.dateAdded, 'prompts'))

  return [...buckets.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([key, counts]) => ({ month: monthLabel(key), ...counts }))
}

const categoryColors: Record<string, string> = {
  Frontend: '#e6fd54',
  Design: '#f8d4fe',
  DevOps: '#a6bb04',
  Workflow: '#583d5f',
  Docs: '#757575',
  Security: '#ff8a65',
  Backend: '#4dd0e1',
  Data: '#b39ddb',
  Meta: '#c5e1a5',
}

/** Real distribution, derived from the skills actually in the library. */
export const skillCategoryBreakdown: CategoryDataPoint[] = Object.entries(
  skills.reduce<Record<string, number>>((counts, skill) => {
    counts[skill.category] = (counts[skill.category] ?? 0) + 1
    return counts
  }, {})
)
  .map(([name, value]) => ({ name, value, color: categoryColors[name] ?? '#757575' }))
  .sort((a, b) => b.value - a.value)
