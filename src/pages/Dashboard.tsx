import { Link } from 'react-router-dom'
import {
  Bell,
  Bot,
  ChevronRight,
  FileText,
  Footprints,
  Gauge,
  Salad,
  Scale,
  Syringe,
  Weight,
} from 'lucide-react'
import { motion } from 'framer-motion'
import { useApp } from '@/context/AppContext'
import { HealthScoreCard } from '@/components/dashboard/HealthScoreCard'
import { StatCard } from '@/components/dashboard/StatCard'
import { Badge } from '@/components/ui/Badge'
import {
  bmiCategory,
  calcBMI,
  fromKg,
  greeting,
} from '@/lib/utils'

const quickActions = [
  { to: '/weight', label: 'Log Weight', icon: Weight, accent: 'bg-brand-50 text-brand-600' },
  { to: '/reports', label: 'Add Report', icon: FileText, accent: 'bg-sky-50 text-sky-600' },
  { to: '/food', label: 'Food Advisor', icon: Salad, accent: 'bg-amber-50 text-amber-600' },
  { to: '/chat', label: 'Ask AI', icon: Bot, accent: 'bg-violet-50 text-violet-600' },
]

export function Dashboard() {
  const { profile, weights, reports, settings, vaccinations } = useApp()

  const sorted = [...weights].sort((a, b) => a.date.localeCompare(b.date))
  const latest = sorted[sorted.length - 1]
  const prev = sorted[sorted.length - 2]
  const unit = settings.units

  const currentKg = latest?.weight ?? 0
  const displayWeight = latest ? fromKg(currentKg, unit).toFixed(1) : '—'
  const delta = latest && prev ? fromKg(currentKg - prev.weight, unit) : 0

  const bmi = latest ? calcBMI(currentKg, profile.heightCm) : null
  const bmiCat = bmiCategory(bmi)

  const nextVaccine = [...vaccinations]
    .filter((v) => new Date(v.nextDue).getTime() > Date.now())
    .sort((a, b) => a.nextDue.localeCompare(b.nextDue))[0]

  const recentReport = [...reports].sort((a, b) => b.date.localeCompare(a.date))[0]

  const today = new Date().toLocaleDateString(undefined, {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  })

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-medium text-slate-400">{today}</p>
        <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-800 sm:text-3xl">
          {greeting()}, {profile.name.split(' ')[0]} 👋
        </h1>
      </div>

      <HealthScoreCard score={82} />

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <StatCard
          icon={Footprints}
          label="Today's Steps"
          value="7,842"
          hint="Goal 10,000"
          accent="violet"
          delay={0.05}
        />
        <StatCard
          icon={Scale}
          label="Current Weight"
          value={`${displayWeight} ${unit}`}
          hint={
            latest && prev
              ? `${delta <= 0 ? '▼' : '▲'} ${Math.abs(delta).toFixed(1)} ${unit} vs last`
              : 'No previous data'
          }
          accent="green"
          delay={0.1}
        />
        <StatCard
          icon={Gauge}
          label="BMI"
          value={bmi ?? '—'}
          hint={bmiCat.label}
          accent="sky"
          delay={0.15}
        />
        <StatCard
          icon={Footprints}
          label="Active Minutes"
          value="46"
          hint="Goal 60 min"
          accent="amber"
          delay={0.2}
        />
      </div>

      {/* Quick actions */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="card p-5"
      >
        <h2 className="mb-4 text-sm font-bold text-slate-700">Quick Actions</h2>
        <div className="grid grid-cols-4 gap-3">
          {quickActions.map(({ to, label, icon: Icon, accent }) => (
            <Link
              key={label}
              to={to}
              className="group flex flex-col items-center gap-2 rounded-2xl p-2 transition hover:bg-slate-50"
            >
              <span
                className={`flex h-12 w-12 items-center justify-center rounded-2xl transition group-hover:scale-105 ${accent}`}
              >
                <Icon className="h-5 w-5" />
              </span>
              <span className="text-center text-[11px] font-semibold text-slate-600">{label}</span>
            </Link>
          ))}
        </div>
      </motion.div>

      <div className="grid gap-4 lg:grid-cols-2">
        {/* Upcoming reminder */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="card flex items-start gap-4 p-5"
        >
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-amber-50 text-amber-600">
            <Bell className="h-5 w-5" />
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between">
              <p className="text-sm font-bold text-slate-700">Upcoming Reminder</p>
              <Badge color="amber">Vaccine</Badge>
            </div>
            {nextVaccine ? (
              <>
                <p className="mt-1 truncate text-sm font-semibold text-slate-800">
                  {nextVaccine.name}
                </p>
                <p className="text-xs text-slate-400">
                  Due{' '}
                  {new Date(nextVaccine.nextDue).toLocaleDateString(undefined, {
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric',
                  })}{' '}
                  · {nextVaccine.hospital}
                </p>
              </>
            ) : (
              <p className="mt-1 text-sm text-slate-400">No upcoming reminders.</p>
            )}
          </div>
        </motion.div>

        {/* Recent report */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="card flex items-start gap-4 p-5"
        >
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-sky-50 text-sky-600">
            <FileText className="h-5 w-5" />
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between">
              <p className="text-sm font-bold text-slate-700">Recent Health Report</p>
              <Badge color={recentReport?.status === 'analyzed' ? 'green' : 'amber'}>
                {recentReport?.status === 'analyzed' ? 'Analyzed' : 'Pending'}
              </Badge>
            </div>
            {recentReport ? (
              <>
                <p className="mt-1 truncate text-sm font-semibold text-slate-800">
                  {recentReport.title}
                </p>
                <p className="line-clamp-1 text-xs text-slate-400">{recentReport.summary}</p>
              </>
            ) : (
              <p className="mt-1 text-sm text-slate-400">No reports yet.</p>
            )}
            <Link
              to="/reports"
              className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-brand-600"
            >
              View all <ChevronRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35 }}
      >
        <Link
          to="/vaccination"
          className="flex items-center gap-4 rounded-3xl border border-slate-100 bg-white p-5 shadow-soft transition hover:shadow-card"
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-50 text-brand-600">
            <Syringe className="h-5 w-5" />
          </div>
          <div className="flex-1">
            <p className="text-sm font-bold text-slate-700">Vaccination Records</p>
            <p className="text-xs text-slate-400">{vaccinations.length} recorded</p>
          </div>
          <ChevronRight className="h-5 w-5 text-slate-300" />
        </Link>
      </motion.div>
    </div>
  )
}
