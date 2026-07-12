import { motion } from 'framer-motion'
import {
  Activity,
  Bot,
  FileText,
  Scale,
  Stethoscope,
  Syringe,
} from 'lucide-react'
import type { ComponentType } from 'react'
import { useApp } from '@/context/AppContext'
import { PageHeader } from '@/components/ui/PageHeader'
import { seedTimeline } from '@/lib/seed'
import { fromKg, relativeDate } from '@/lib/utils'
import type { TimelineEvent } from '@/types'

const meta: Record<
  TimelineEvent['type'],
  { icon: ComponentType<{ className?: string }>; color: string; dot: string }
> = {
  weight: { icon: Scale, color: 'bg-brand-50 text-brand-600', dot: 'bg-brand-500' },
  report: { icon: FileText, color: 'bg-sky-50 text-sky-600', dot: 'bg-sky-500' },
  ai: { icon: Bot, color: 'bg-violet-50 text-violet-600', dot: 'bg-violet-500' },
  vaccine: { icon: Syringe, color: 'bg-amber-50 text-amber-600', dot: 'bg-amber-500' },
  medical: { icon: Stethoscope, color: 'bg-rose-50 text-rose-600', dot: 'bg-rose-500' },
}

export function Timeline() {
  const { weights, reports, vaccinations, medical, settings } = useApp()

  // Build live events from stored data and merge with curated seed events.
  const live: TimelineEvent[] = []

  const latestWeight = [...weights].sort((a, b) => b.date.localeCompare(a.date))[0]
  if (latestWeight) {
    live.push({
      id: `w-${latestWeight.id}`,
      type: 'weight',
      title: 'Weight updated',
      description: `Logged ${fromKg(latestWeight.weight, settings.units).toFixed(1)} ${settings.units}.`,
      date: latestWeight.date,
    })
  }

  reports.slice(0, 2).forEach((r) => {
    live.push({
      id: `r-${r.id}`,
      type: 'report',
      title: 'Health report uploaded',
      description: `${r.title} — ${r.status === 'analyzed' ? 'analyzed' : 'pending analysis'}.`,
      date: r.date,
    })
  })

  vaccinations.slice(0, 1).forEach((v) => {
    live.push({
      id: `v-${v.id}`,
      type: 'vaccine',
      title: 'Vaccination added',
      description: `${v.name} at ${v.hospital}.`,
      date: v.date,
    })
  })

  medical.slice(0, 1).forEach((m) => {
    live.push({
      id: `m-${m.id}`,
      type: 'medical',
      title: 'Medical history updated',
      description: `Added ${m.category}: ${m.name}.`,
      date: m.date,
    })
  })

  const seen = new Set(live.map((e) => `${e.type}-${e.title}`))
  const merged = [
    ...live,
    ...seedTimeline.filter((e) => !seen.has(`${e.type}-${e.title}`)),
  ].sort((a, b) => b.date.localeCompare(a.date))

  return (
    <div>
      <PageHeader title="Timeline" subtitle="A chronological view of your health journey." />

      <div className="relative pl-2">
        <div className="absolute bottom-2 left-[1.4rem] top-2 w-px bg-slate-200" />
        <div className="space-y-4">
          {merged.map((event, i) => {
            const { icon: Icon, color, dot } = meta[event.type]
            return (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className="relative flex gap-4"
              >
                <div className="relative z-10 flex flex-col items-center">
                  <span
                    className={`flex h-10 w-10 items-center justify-center rounded-2xl ring-4 ring-slate-50 ${color}`}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                </div>
                <div className="card mb-1 flex-1 p-4">
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-sm font-bold text-slate-800">{event.title}</p>
                    <span className="whitespace-nowrap text-xs font-medium text-slate-400">
                      {relativeDate(event.date)}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-slate-500">{event.description}</p>
                  <span
                    className={`mt-2 inline-block h-1.5 w-1.5 rounded-full ${dot}`}
                    aria-hidden
                  />
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>

      {merged.length === 0 && (
        <div className="mt-6 flex flex-col items-center rounded-3xl border border-dashed border-slate-200 py-12 text-center">
          <Activity className="h-8 w-8 text-slate-300" />
          <p className="mt-3 text-sm text-slate-400">No activity yet.</p>
        </div>
      )}
    </div>
  )
}
