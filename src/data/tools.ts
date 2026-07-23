import type { Tool } from '../types/tool'
import raw from './tools/tools.json'

/** Curated external dev tools, libraries, and design resources — sorted A→Z. */
export const tools: Tool[] = (raw as Tool[])
  .slice()
  .sort((a, b) => a.name.localeCompare(b.name))

/** Bare hostname for display, e.g. "https://react.dev" -> "react.dev". */
export const toolHost = (url: string): string => {
  try {
    return new URL(url).hostname.replace(/^www\./, '')
  } catch {
    return url
  }
}
