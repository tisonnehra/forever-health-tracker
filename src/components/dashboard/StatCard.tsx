import type { ComponentType, ReactNode } from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

interface StatCardProps {
  icon: ComponentType<{ className?: string }>
  label: string
  value: ReactNode
  hint?: ReactNode
  accent?: 'green' | 'amber' | 'sky' | 'violet' | 'rose'
  delay?: number
}

const accents: Record<string, string> = {
  green: 'bg-brand-50 text-brand-600',
  amber: 'bg-amber-50 text-amber-600',
  sky: 'bg-sky-50 text-sky-600',
  violet: 'bg-violet-50 text-violet-600',
  rose: 'bg-rose-50 text-rose-600',
}

export function StatCard({
  icon: Icon,
  label,
  value,
  hint,
  accent = 'green',
  delay = 0,
}: StatCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      className="card p-5"
    >
      <div className={cn('mb-4 flex h-11 w-11 items-center justify-center rounded-2xl', accents[accent])}>
        <Icon className="h-5 w-5" />
      </div>
      <p className="text-sm font-medium text-slate-500">{label}</p>
      <p className="mt-1 text-2xl font-extrabold tracking-tight text-slate-800">{value}</p>
      {hint && <p className="mt-1 text-xs font-medium text-slate-400">{hint}</p>}
    </motion.div>
  )
}
