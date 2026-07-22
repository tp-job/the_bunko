import type { Skill } from '../../types/skill'
import { parseFrontmatter, slugFromPath } from '../../lib/frontmatter'
import { skillCatalog } from './catalog'

const sources = import.meta.glob('./skills/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>

/**
 * Every skill is a real SKILL.md on disk. The file is the product — `content`
 * is the untouched source, so copying it yields a working skill definition.
 */
export const skills: Skill[] = Object.entries(sources)
  .map(([path, raw]) => {
    const id = slugFromPath(path)
    const meta = skillCatalog[id]
    if (!meta) {
      throw new Error(`Missing catalog entry for skill "${id}" (${path})`)
    }

    const { data, body } = parseFrontmatter(raw)

    return {
      id,
      title: meta.title,
      description: data.description ?? '',
      category: meta.category,
      icon: meta.icon,
      featured: meta.featured,
      dateAdded: meta.dateAdded,
      author: meta.author,
      tags: meta.tags,
      language: meta.language,
      version: meta.version,
      path: `.claude/skills/${id}/SKILL.md`,
      content: raw.trim(),
      body,
    }
  })
  .sort((a, b) => b.dateAdded.localeCompare(a.dateAdded))

export const getSkill = (id: string | undefined): Skill | undefined =>
  skills.find((skill) => skill.id === id)
