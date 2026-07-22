import type { SkillCategory } from '../../types/skill'

export interface SkillCatalogEntry {
  /** Display name — the frontmatter `name` stays kebab-case for the agent runtime. */
  title: string
  category: SkillCategory
  /** Material Symbols ligature. */
  icon: string
  tags: string[]
  language?: string
  version: string
  author: string
  dateAdded: string
  featured?: boolean
}

/**
 * Presentation metadata for each SKILL.md in ./skills.
 * The markdown files stay valid, copy-ready skill definitions — nothing in here
 * is written into them, so what a user copies is exactly what an agent loads.
 */
export const skillCatalog: Record<string, SkillCatalogEntry> = {
  'vercel-react-best-practices': {
    title: 'React Best Practices',
    category: 'Frontend',
    icon: 'code_blocks',
    tags: ['react', 'nextjs', 'performance', 'rsc'],
    language: 'TypeScript',
    version: '1.2.0',
    author: 'The Bunko',
    dateAdded: '2026-03-04',
    featured: true,
  },
  'clean-code-javascript': {
    title: 'Clean Code JS/TS',
    category: 'Frontend',
    icon: 'auto_fix_high',
    tags: ['javascript', 'typescript', 'readability', 'review'],
    language: 'TypeScript',
    version: '1.1.0',
    author: 'The Bunko',
    dateAdded: '2026-02-11',
  },
  'css-architecture': {
    title: 'CSS Architecture',
    category: 'Frontend',
    icon: 'style',
    tags: ['css', 'tailwind', 'tokens', 'theming'],
    language: 'CSS',
    version: '1.0.3',
    author: 'The Bunko',
    dateAdded: '2026-01-22',
  },
  lighthouse: {
    title: 'Lighthouse Optimizer',
    category: 'Frontend',
    icon: 'speed',
    tags: ['performance', 'core-web-vitals', 'seo', 'a11y'],
    version: '2.0.1',
    author: 'The Bunko',
    dateAdded: '2026-04-18',
  },
  flutter: {
    title: 'Flutter',
    category: 'Frontend',
    icon: 'phone_iphone',
    tags: ['flutter', 'dart', 'mobile', 'state'],
    language: 'Dart',
    version: '1.0.0',
    author: 'The Bunko',
    dateAdded: '2026-05-02',
  },
  'threejs-3d': {
    title: 'Three.js 3D',
    category: 'Frontend',
    icon: 'deployed_code',
    tags: ['threejs', 'webgl', 'r3f', 'performance'],
    language: 'TypeScript',
    version: '1.0.1',
    author: 'The Bunko',
    dateAdded: '2026-04-29',
  },

  'java-api-performance': {
    title: 'Java API Performance',
    category: 'Backend',
    icon: 'bolt',
    tags: ['java', 'spring-boot', 'jpa', 'performance'],
    language: 'Java',
    version: '1.3.0',
    author: 'The Bunko',
    dateAdded: '2026-02-27',
  },
  'supabase-senior': {
    title: 'Supabase',
    category: 'Backend',
    icon: 'database',
    tags: ['supabase', 'postgres', 'rls', 'auth'],
    language: 'SQL',
    version: '1.1.2',
    author: 'The Bunko',
    dateAdded: '2026-03-19',
  },

  'frontend-design': {
    title: 'Frontend Design',
    category: 'Design',
    icon: 'palette',
    tags: ['typography', 'spacing', 'hierarchy', 'color'],
    version: '1.2.1',
    author: 'The Bunko',
    dateAdded: '2026-01-09',
  },
  'google-design-system': {
    title: 'Material Design 3',
    category: 'Design',
    icon: 'grid_view',
    tags: ['material', 'md3', 'tokens', 'theming'],
    version: '1.0.4',
    author: 'The Bunko',
    dateAdded: '2026-02-02',
  },
  'web-design-guidelines': {
    title: 'Web Design Guidelines',
    category: 'Design',
    icon: 'checklist',
    tags: ['a11y', 'forms', 'responsive', 'review'],
    version: '1.1.0',
    author: 'The Bunko',
    dateAdded: '2026-01-30',
  },
  'ui-checker': {
    title: 'UI Checker',
    category: 'Design',
    icon: 'fact_check',
    tags: ['review', 'qa', 'a11y', 'states'],
    version: '1.0.2',
    author: 'The Bunko',
    dateAdded: '2026-05-14',
  },
  'ai-web-product-craft': {
    title: 'AI Product Craft',
    category: 'Design',
    icon: 'neurology',
    tags: ['llm', 'streaming', 'evals', 'trust'],
    version: '1.0.0',
    author: 'The Bunko',
    dateAdded: '2026-06-08',
  },

  'owasp-top-10-2025': {
    title: 'OWASP Top 10',
    category: 'Security',
    icon: 'gpp_maybe',
    tags: ['owasp', 'appsec', 'review', 'vulnerabilities'],
    version: '2025.1',
    author: 'The Bunko',
    dateAdded: '2026-03-27',
  },
  security: {
    title: 'Secure Defaults',
    category: 'Security',
    icon: 'shield_lock',
    tags: ['validation', 'secrets', 'authz', 'uploads'],
    version: '1.2.0',
    author: 'The Bunko',
    dateAdded: '2026-02-16',
  },

  'data-analyze': {
    title: 'Data Analysis',
    category: 'Data',
    icon: 'query_stats',
    tags: ['pandas', 'sql', 'eda', 'metrics'],
    language: 'Python',
    version: '1.1.1',
    author: 'The Bunko',
    dateAdded: '2026-04-05',
  },
  'view-pdf': {
    title: 'PDF Extraction',
    category: 'Data',
    icon: 'picture_as_pdf',
    tags: ['pdf', 'ocr', 'tables', 'forms'],
    language: 'Python',
    version: '1.0.0',
    author: 'The Bunko',
    dateAdded: '2026-05-21',
  },

  'deploy-to-vercel': {
    title: 'Deploy to Vercel',
    category: 'DevOps',
    icon: 'rocket_launch',
    tags: ['vercel', 'deploy', 'env', 'domains'],
    version: '1.2.0',
    author: 'The Bunko',
    dateAdded: '2026-03-12',
  },
  'vercel-cli-with-tokens': {
    title: 'Vercel CLI + Tokens',
    category: 'DevOps',
    icon: 'terminal',
    tags: ['vercel', 'cli', 'ci', 'automation'],
    version: '1.0.1',
    author: 'The Bunko',
    dateAdded: '2026-03-13',
  },
  'tracking-and-debugging': {
    title: 'Tracking & Debugging',
    category: 'DevOps',
    icon: 'bug_report',
    tags: ['logging', 'tracing', 'observability', 'debugging'],
    version: '1.1.0',
    author: 'The Bunko',
    dateAdded: '2026-04-23',
  },

  'long-horizon-engineering-workflow': {
    title: 'Long-Horizon Workflow',
    category: 'Workflow',
    icon: 'timeline',
    tags: ['planning', 'checkpoints', 'incremental', 'context'],
    version: '1.0.2',
    author: 'The Bunko',
    dateAdded: '2026-06-01',
  },
  'requirement-gathering': {
    title: 'Requirement Gathering',
    category: 'Workflow',
    icon: 'assignment',
    tags: ['discovery', 'scope', 'acceptance-criteria', 'edge-cases'],
    version: '1.1.0',
    author: 'The Bunko',
    dateAdded: '2026-02-20',
  },
  'senior-leadership-advisor': {
    title: 'Leadership Advisor',
    category: 'Workflow',
    icon: 'groups',
    tags: ['strategy', 'prioritisation', 'communication', 'teams'],
    version: '1.0.1',
    author: 'The Bunko',
    dateAdded: '2026-06-17',
  },

  'knowledge-base': {
    title: 'Knowledge Base',
    category: 'Docs',
    icon: 'menu_book',
    tags: ['documentation', 'adr', 'runbooks', 'onboarding'],
    version: '1.1.0',
    author: 'The Bunko',
    dateAdded: '2026-01-16',
  },
  'obsidian-vault': {
    title: 'Obsidian Vault',
    category: 'Docs',
    icon: 'hub',
    tags: ['obsidian', 'notes', 'linking', 'pkm'],
    version: '1.0.0',
    author: 'The Bunko',
    dateAdded: '2026-05-07',
  },
  'cs-course-designer': {
    title: 'CS Course Designer',
    category: 'Docs',
    icon: 'school',
    tags: ['curriculum', 'teaching', 'exercises', 'assessment'],
    version: '1.0.1',
    author: 'The Bunko',
    dateAdded: '2026-06-24',
  },

  'agent-skill-creator': {
    title: 'Agent Skill Creator',
    category: 'Meta',
    icon: 'construction',
    tags: ['skills', 'agents', 'authoring', 'triggering'],
    version: '1.2.0',
    author: 'The Bunko',
    dateAdded: '2026-07-02',
  },
  'skill-creator': {
    title: 'Skill Evaluator',
    category: 'Meta',
    icon: 'science',
    tags: ['skills', 'evals', 'benchmarking', 'tuning'],
    version: '1.1.0',
    author: 'The Bunko',
    dateAdded: '2026-07-09',
  },
}
