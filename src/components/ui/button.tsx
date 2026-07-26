import * as React from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '../../lib/utils'

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap font-headline font-bold uppercase tracking-widest text-[11px] transition-all duration-200 active:scale-95 disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        default: 'bg-[var(--color-primary)] text-[var(--color-on-primary)] hover:brightness-110 shadow-lg shadow-[var(--color-primary)]/20',
        secondary: 'bg-[var(--color-secondary)] text-[var(--color-on-secondary)] hover:brightness-110',
        outline: 'border border-[var(--color-outline-variant)] text-white hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]',
        ghost: 'bg-white/5 text-white hover:bg-white/10',
        destructive: 'bg-[var(--color-error)] text-white hover:brightness-110',
        link: 'text-[var(--color-primary)] underline-offset-4 hover:underline',
      },
      size: {
        default: 'h-10 px-6 py-2 rounded-lg',
        sm: 'h-8 px-4 py-1.5 rounded-lg text-[10px]',
        lg: 'h-12 px-8 py-3 rounded-full text-sm',
        icon: 'h-10 w-10 rounded-lg',
        pill: 'h-10 px-6 py-2 rounded-full',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button'
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = 'Button'

// eslint-disable-next-line react-refresh/only-export-components
export { Button, buttonVariants }
