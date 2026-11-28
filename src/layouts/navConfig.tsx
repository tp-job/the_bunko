export interface HeaderLink {
  label: string
  to: string
}

/** Top-level sections, shown inline in the header — the first tier of nav. */
export const headerNav: HeaderLink[] = [
  { label: 'Dashboard', to: '/dashboard' },
  { label: 'Plugin', to: '/plugin' },
  { label: 'Skills', to: '/library' },
  { label: 'Prompts', to: '/prompts' },
  { label: 'Tools', to: '/tools' },
  { label: 'Rules', to: '/rules' },
  { label: 'Known Issues', to: '/known-issues' },
  { label: 'Docs', to: '/docs' },
]

export type Section = 'dashboard' | 'plugin' | 'library' | 'prompts' | 'tools' | 'rules' | 'known-issues' | 'docs' | 'other'

/** Which section a path belongs to — drives both header highlighting and sidebar content. */
export function sectionFor(pathname: string): Section {
  if (pathname === '/dashboard') return 'dashboard'
  if (pathname.startsWith('/plugin')) return 'plugin'
  if (pathname.startsWith('/library')) return 'library'
  if (pathname.startsWith('/prompts')) return 'prompts'
  if (pathname.startsWith('/tools')) return 'tools'
  if (pathname.startsWith('/rules')) return 'rules'
  if (pathname.startsWith('/known-issues')) return 'known-issues'
  if (pathname.startsWith('/docs')) return 'docs'
  return 'other'
}
