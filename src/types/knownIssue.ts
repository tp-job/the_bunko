/** Where in the app a known issue applies. */
export const knownIssueAreas = [
  'skills',
  'prompts',
  'rules',
  'tools',
  'dashboard',
  'navigation',
  'content',
  'build',
  'other',
] as const
export type KnownIssueArea = (typeof knownIssueAreas)[number]

/** How much it matters if you hit it — not a workflow state, just a read on severity. */
export const knownIssueImpacts = ['high', 'medium', 'low'] as const
export type KnownIssueImpact = (typeof knownIssueImpacts)[number]

export interface KnownIssue {
  /** URL slug and markdown filename — /known-issues/:id */
  id: string
  title: string
  /** The `description` frontmatter field: a one-line summary of the gotcha. */
  description: string
  area: KnownIssueArea
  impact: KnownIssueImpact
  /** Material Symbols ligature. */
  icon: string
  tags: string[]
  dateAdded: string
  author: string
  /**
   * The write-up itself, frontmatter stripped. This is what gets copied — the
   * frontmatter is app-only metadata and never leaves with it.
   */
  body: string
}
