import type { FC } from 'react'
import { Download } from 'lucide-react'
import { cn } from '../lib/utils'
import { downloadText } from '../lib/clipboard'

interface DownloadButtonProps {
  filename: string
  value: string
  label?: string
  mime?: string
  variant?: 'inline' | 'icon'
  className?: string
}

const variantClasses = {
  inline:
    'gap-2 text-[10px] font-headline font-bold uppercase tracking-widest text-white/50 hover:text-white transition-colors',
  icon:
    'w-12 h-12 justify-center rounded-full border border-white/10 text-white/50 hover:text-white hover:bg-white/5 transition-all',
} as const

const DownloadButton: FC<DownloadButtonProps> = ({
  filename,
  value,
  label,
  mime,
  variant = 'inline',
  className,
}) => (
  <button
    type="button"
    onClick={() => downloadText(filename, value, mime)}
    title={`Download ${filename}`}
    aria-label={`Download ${filename}`}
    className={cn(
      'inline-flex items-center rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)]',
      variantClasses[variant],
      className
    )}
  >
    <Download size={variant === 'icon' ? 18 : 14} />
    {variant !== 'icon' && (label ?? filename)}
  </button>
)

export default DownloadButton
