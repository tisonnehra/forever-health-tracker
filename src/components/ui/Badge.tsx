import { cn } from '@/lib/utils'

const styles: Record<string, string> = {
  green: 'bg-brand-50 text-brand-700',
  amber: 'bg-amber-50 text-amber-600',
  rose: 'bg-rose-50 text-rose-600',
  sky: 'bg-sky-50 text-sky-600',
  slate: 'bg-slate-100 text-slate-600',
  violet: 'bg-violet-50 text-violet-600',
}

export function Badge({
  children,
  color = 'slate',
  className,
}: {
  children: React.ReactNode
  color?: keyof typeof styles
  className?: string
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold',
        styles[color],
        className,
      )}
    >
      {children}
    </span>
  )
}
