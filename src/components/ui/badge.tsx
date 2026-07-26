import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '../../lib/utils'

const badgeVariants = cva(
  'inline-flex items-center px-3 py-1 rounded-full font-headline font-bold uppercase tracking-widest text-[10px] transition-colors',
  {
    variants: {
      variant: {
        primary: 'bg-[var(--color-primary)]/10 text-[var(--color-primary)]',
        secondary: 'bg-[var(--color-secondary-container)]/30 text-[var(--color-secondary)]',
        outline: 'border border-[var(--color-outline-variant)] text-[var(--color-on-surface-variant)]',
        error: 'bg-[var(--color-error)]/10 text-[var(--color-error)]',
        ghost: 'bg-white/5 text-white/60',
      },
    },
    defaultVariants: {
      variant: 'secondary',
    },
  }
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export { Badge, badgeVariants }
