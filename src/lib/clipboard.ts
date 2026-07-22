import { useCallback, useEffect, useRef, useState } from 'react'

/**
 * Writes text to the clipboard.
 *
 * `navigator.clipboard` is only available in secure contexts (https / localhost),
 * so LAN previews and http deployments fall back to a hidden textarea + execCommand.
 */
export async function copyText(text: string): Promise<boolean> {
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text)
      return true
    } catch {
      // Permission denied or non-secure context — fall through to the legacy path.
    }
  }

  try {
    const textarea = document.createElement('textarea')
    textarea.value = text
    textarea.setAttribute('readonly', '')
    textarea.style.position = 'fixed'
    textarea.style.top = '-1000px'
    textarea.style.opacity = '0'
    document.body.appendChild(textarea)
    textarea.select()
    const ok = document.execCommand('copy')
    document.body.removeChild(textarea)
    return ok
  } catch {
    return false
  }
}

export type CopyState = 'idle' | 'copied' | 'error'

/** Copy handler plus a transient state for button feedback. */
export function useCopyToClipboard(resetAfterMs = 2000) {
  const [state, setState] = useState<CopyState>('idle')
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)

  useEffect(() => () => clearTimeout(timer.current), [])

  const copy = useCallback(
    async (text: string) => {
      const ok = await copyText(text)
      setState(ok ? 'copied' : 'error')
      clearTimeout(timer.current)
      timer.current = setTimeout(() => setState('idle'), resetAfterMs)
      return ok
    },
    [resetAfterMs]
  )

  return { state, copy }
}

/** Saves text as a file so a rule set or skill can be dropped straight into a repo. */
export function downloadText(filename: string, text: string, mime = 'text/markdown') {
  const blob = new Blob([text], { type: `${mime};charset=utf-8` })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}
