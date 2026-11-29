import type { Skill, SkillCategory } from '../../types/skill'
import { skillCategories } from '../../types/skill'
import { invokeCommand, plugin } from '../plugin'
import entries from './agent-skills.json'

/**
 * Summaries of every skill in the agent-skill plugin. The full SKILL.md files
 * stay in that repository — this site describes them and links to the source,
 * so there is no second copy to drift out of date.
 */
export const skills: Skill[] = entries.map((entry) => {
  const category = entry.category as SkillCategory
  if (!skillCategories.includes(category)) {
    throw new Error(`Unknown category "${entry.category}" on skill "${entry.id}"`)
  }

  // Hubs sit at the repository root; every other skill is filed under its realm folder.
  const folder = category === 'Hub' ? entry.id : `${category.toLowerCase()}/${entry.id}`
  const path = `${folder}/SKILL.md`

  return {
    ...entry,
    category,
    path,
    sourceUrl: `${plugin.repoUrl}/blob/main/${path}`,
    // A specialist has no command of its own, so it is reached through its hub's.
    command: invokeCommand(entry.hub ?? entry.id),
  }
})

export const getSkill = (id: string | undefined): Skill | undefined =>
  skills.find((skill) => skill.id === id)

/** Skills the plugin loads directly — everything that is not behind a hub. */
export const activeSkills = skills.filter((skill) => !skill.hub)

export const hubs = skills.filter((skill) => skill.category === 'Hub')

export const spokesOf = (hubId: string): Skill[] => skills.filter((skill) => skill.hub === hubId)
