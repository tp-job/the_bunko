/**
 * Facts about the agent-skill plugin, shared by the landing page, the plugin
 * guide, and every skill page. Source of truth: the repository's README and
 * `.claude-plugin/` manifests.
 */

export const plugin = {
  name: 'agent-skill',
  marketplace: 'tp-job-skills',
  repo: 'tp-job/agent_skill',
  repoUrl: 'https://github.com/tp-job/agent_skill',
} as const

export const installCommands = [
  `/plugin marketplace add ${plugin.repo}`,
  `/plugin install ${plugin.name}@${plugin.marketplace}`,
]

export const updateCommand = `/plugin marketplace update ${plugin.marketplace}`

/** Slash command that opens an active skill by name. Hub specialists have none. */
export const invokeCommand = (skillId: string) => `/${plugin.name}:${skillId}`
