export interface ParsedDocument {
  /** Key/value pairs from the leading `---` block. */
  data: Record<string, string>
  /** Everything after the frontmatter block. */
  body: string
  /** The untouched source, including frontmatter. */
  raw: string
}

const FRONTMATTER = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?/

/**
 * Minimal frontmatter reader for the flat `key: value` blocks used by our
 * skill and prompt files. Values may be quoted; a trailing `>-` folded block is
 * joined into a single line, which is how long descriptions are written.
 */
export function parseFrontmatter(raw: string): ParsedDocument {
  const match = raw.match(FRONTMATTER)
  if (!match) {
    return { data: {}, body: raw.trim(), raw }
  }

  const data: Record<string, string> = {}
  let key: string | null = null
  let folded: string[] = []

  const commit = () => {
    if (key && folded.length) {
      data[key] = folded.join(' ').trim()
    }
    folded = []
  }

  for (const line of match[1].split(/\r?\n/)) {
    const entry = line.match(/^([A-Za-z0-9_-]+):\s*(.*)$/)
    if (entry) {
      commit()
      key = entry[1]
      const value = entry[2].trim()
      // `>-` and `|` open a folded block; the value continues on the next lines.
      data[key] = value === '>-' || value === '>' || value === '|' ? '' : unquote(value)
      if (data[key] === '') folded = []
    } else if (key && line.trim()) {
      folded.push(line.trim())
    }
  }
  commit()

  return { data, body: raw.slice(match[0].length).trim(), raw }
}

function unquote(value: string): string {
  if (value.length > 1 && ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'")))) {
    return value.slice(1, -1)
  }
  return value
}

/** `./skills/java-api-performance.md` -> `java-api-performance` */
export function slugFromPath(path: string): string {
  return path.split('/').pop()!.replace(/\.md$/, '')
}
