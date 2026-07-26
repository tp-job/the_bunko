import type { KnownIssue, KnownIssueArea, KnownIssueImpact } from '../../types/knownIssue'
import { knownIssueAreas, knownIssueImpacts } from '../../types/knownIssue'
import { parseFrontmatter, slugFromPath } from '../../lib/frontmatter'

const sources = import.meta.glob('./known-issues/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>

const asArea = (value: string): KnownIssueArea =>
  knownIssueAreas.includes(value as KnownIssueArea) ? (value as KnownIssueArea) : 'other'

const asImpact = (value: string): KnownIssueImpact =>
  knownIssueImpacts.includes(value as KnownIssueImpact) ? (value as KnownIssueImpact) : 'low'

/**
 * Every known issue is a single self-describing markdown file — metadata in the
 * frontmatter, the write-up in the body, exactly like a prompt.
 *
 * Unlike a skill, nothing outside this app ever loads one of these, so there is
 * no reason to keep metadata in a separate catalog: adding knowledge means
 * writing one file and nothing else. The body is what gets copied; the
 * frontmatter is app-only and never leaves with it.
 */
export const knownIssues: KnownIssue[] = Object.entries(sources)
  .map(([path, raw]) => {
    const id = slugFromPath(path)
    const { data, body } = parseFrontmatter(raw)

    return {
      id,
      title: data.title ?? id,
      description: data.description ?? '',
      area: asArea(data.area ?? ''),
      impact: asImpact(data.impact ?? ''),
      icon: data.icon ?? 'bug_report',
      tags: (data.tags ?? '').split(',').map((tag) => tag.trim()).filter(Boolean),
      author: data.author ?? 'The Bunko',
      dateAdded: data.dateAdded ?? '',
      body,
    }
  })
  .sort((a, b) => b.dateAdded.localeCompare(a.dateAdded))

export const getKnownIssue = (id: string | undefined): KnownIssue | undefined =>
  knownIssues.find((issue) => issue.id === id)
