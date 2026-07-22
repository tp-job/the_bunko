import type { Prompt } from '../types/prompt'
import { parseFrontmatter, slugFromPath } from '../lib/frontmatter'

const sources = import.meta.glob('./prompt_data/prompts/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>

/**
 * Each prompt is a markdown file whose body is the prompt itself — copying
 * yields text that can be pasted straight into an LLM, with no metadata attached.
 */
export const prompts: Prompt[] = Object.entries(sources)
  .map(([path, raw]) => {
    const slug = slugFromPath(path)
    const { data, body } = parseFrontmatter(raw)
    return {
      slug,
      title: data.title ?? slug,
      description: data.description ?? '',
      category: data.category ?? 'General',
      tags: (data.tags ?? '').split(',').map((tag) => tag.trim()).filter(Boolean),
      author: data.author ?? 'The Bunko',
      dateAdded: data.dateAdded ?? '',
      body,
    }
  })
  .sort((a, b) => a.title.localeCompare(b.title))

export const promptCategories: string[] = [
  ...new Set(prompts.map((prompt) => prompt.category)),
].sort()

export const getPrompt = (slug: string | undefined): Prompt | undefined =>
  prompts.find((prompt) => prompt.slug === slug)
