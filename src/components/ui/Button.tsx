import { forwardRef, type ButtonHTMLAttributes } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const button = cva(
  'inline-flex items-center justify-center gap-2 font-semibold rounded-2xl transition active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none focus-visible:outline-none focus-visible:ring-4',
  {
    variants: {
      variant: {
        primary:
          'bg-brand-500 text-white shadow-glow hover:bg-brand-600 focus-visible:ring-brand-200',
        secondary:
          'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50 focus-visible:ring-slate-100',
        ghost: 'text-slate-600 hover:bg-slate-100 focus-visible:ring-slate-100',
        soft: 'bg-brand-50 text-brand-700 hover:bg-brand-100 focus-visible:ring-brand-100',
        danger: 'bg-rose-50 text-rose-600 hover:bg-rose-100 focus-visible:ring-rose-100',
      },
      size: {
        sm: 'text-sm px-3 py-2',
        md: 'text-sm px-5 py-3',
        lg: 'text-base px-6 py-3.5',
        icon: 'h-10 w-10',
      },
    },
    defaultVariants: { variant: 'primary', size: 'md' },
  },
)

export interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof button> {}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => (
    <button ref={ref} className={cn(button({ variant, size }), className)} {...props} />
  ),
)
Button.displayName = 'Button'
