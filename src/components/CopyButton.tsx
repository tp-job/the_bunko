import type { FC, ReactNode } from 'react'
import { Check, Copy, X } from 'lucide-react'
import { cn } from '../lib/utils'
import { useCopyToClipboard } from '../lib/clipboard'

interface CopyButtonProps {
  /** Text placed on the clipboard. */
  value: string
  /** Label shown next to the icon. Omit for an icon-only button. */
  label?: string
  /** Label shown while the copied state is active. */
  copiedLabel?: string
  /** Accessible name — required when no label is rendered. */
  title?: string
  variant?: 'inline' | 'solid' | 'icon'
  className?: string
  children?: ReactNode
}

const variantClasses = {
  inline:
    'gap-2 text-[10px] font-headline font-bold uppercase tracking-widest text-white/50 hover:text-white transition-colors',
  solid:
    'gap-3 px-6 py-3 rounded-full bg-[var(--color-primary)] text-[var(--color-on-primary)] font-headline font-bold text-sm shadow-[0_10px_30px_rgba(230,253,84,0.2)] hover:shadow-[0_15px_40px_rgba(230,253,84,0.3)] active:scale-95 transition-all',
  icon:
    'w-12 h-12 justify-center rounded-full border border-white/10 text-white/50 hover:text-white hover:bg-white/5 transition-all',
} as const

const CopyButton: FC<CopyButtonProps> = ({
  value,
  label,
  copiedLabel = 'Copied',
  title,
  variant = 'inline',
  className,
}) => {
  const { state, copy } = useCopyToClipboard()

  const icon =
    state === 'copied' ? <Check size={variant === 'icon' ? 18 : 14} />
      : state === 'error' ? <X size={variant === 'icon' ? 18 : 14} />
      : <Copy size={variant === 'icon' ? 18 : 14} />

  const text =
    state === 'copied' ? copiedLabel
      : state === 'error' ? 'Press Ctrl+C'
      : label

  return (
    <button
      type="button"
      onClick={() => copy(value)}
      title={title ?? label ?? 'Copy'}
      aria-label={title ?? label ?? 'Copy'}
      aria-live="polite"
      className={cn(
        'inline-flex items-center rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)]',
        variantClasses[variant],
        state === 'copied' && variant !== 'solid' && 'text-[var(--color-primary)]',
        state === 'error' && variant !== 'solid' && 'text-[var(--color-error)]',
        className
      )}
    >
      {icon}
      {variant !== 'icon' && text}
    </button>
  )
}

export default CopyButton
