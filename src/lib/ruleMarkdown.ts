import type { Rule, RuleSection, RuleSet, RuleSeverity } from '../types/rule'

const severityLabel: Record<RuleSeverity, string> = {
  required: 'REQUIRED',
  recommended: 'RECOMMENDED',
  avoid: 'AVOID',
}

const HOW_TO_READ = `**REQUIRED** rules are enforced in review and CI — a change that breaks one does
not merge. **RECOMMENDED** rules are the default you deviate from only with a
stated reason. **AVOID** marks patterns that have caused real incidents.`

function ruleToMarkdown(rule: Rule): string {
  const lines = [`- **${rule.title}** \`${severityLabel[rule.severity]}\``, `  ${rule.description}`]

  if (rule.example) {
    lines.push('', `  _${rule.example.label}:_`, '', '  ```', ...rule.example.code.split('\n').map((line) => `  ${line}`), '  ```')
  }

  return lines.join('\n')
}

function sectionToMarkdown(section: RuleSection): string {
  return [
    `## ${section.title}`,
    '',
    section.summary,
    '',
    section.rules.map(ruleToMarkdown).join('\n\n'),
  ].join('\n')
}

/**
 * Renders a rule set as a standalone markdown document — the shape an agent
 * instruction file (AGENTS.md, CLAUDE.md, .cursorrules) expects.
 */
export function ruleSetToMarkdown(set: RuleSet): string {
  return [
    `# ${set.title}`,
    '',
    `> ${set.tagline}`,
    '',
    set.description,
    '',
    HOW_TO_READ,
    '',
    set.sections.map(sectionToMarkdown).join('\n\n'),
    '',
  ].join('\n')
}

/** All rule sets in one file, for dropping into a repo as a single instruction doc. */
export function allRuleSetsToMarkdown(sets: RuleSet[]): string {
  return [
    '# Engineering Rules',
    '',
    'The standards every contributor and agent operates under.',
    '',
    HOW_TO_READ,
    '',
    '---',
    '',
    sets
      .map((set) =>
        [
          `# ${set.title}`,
          '',
          `> ${set.tagline}`,
          '',
          set.description,
          '',
          set.sections.map(sectionToMarkdown).join('\n\n'),
        ].join('\n')
      )
      .join('\n\n---\n\n'),
    '',
  ].join('\n')
}

/** A single section, for teams that only want one part of a set. */
export function sectionToMarkdownDoc(set: RuleSet, section: RuleSection): string {
  return [`# ${set.title} — ${section.title}`, '', sectionToMarkdown(section), ''].join('\n')
}
