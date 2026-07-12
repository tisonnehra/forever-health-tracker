import { useMemo, useState } from 'react'
import { Plus, Scale, TrendingDown, TrendingUp, Trash2 } from 'lucide-react'
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { useApp } from '@/context/AppContext'
import { PageHeader } from '@/components/ui/PageHeader'
import { Button } from '@/components/ui/Button'
import { Input, Select } from '@/components/ui/Input'
import { Modal } from '@/components/ui/Modal'
import { Badge } from '@/components/ui/Badge'
import {
  bmiCategory,
  calcBMI,
  fromKg,
  formatDate,
  toKg,
  todayISO,
  uid,
} from '@/lib/utils'
import type { WeightEntry, WeightUnit } from '@/types'

export function WeightTracker() {
  const { weights, setWeights, profile, settings } = useApp()
  const unit = settings.units

  const [open, setOpen] = useState(false)
  const [value, setValue] = useState('')
  const [entryUnit, setEntryUnit] = useState<WeightUnit>(unit)
  const [date, setDate] = useState(todayISO())

  const sorted = useMemo(
    () => [...weights].sort((a, b) => a.date.localeCompare(b.date)),
    [weights],
  )

  const chartData = sorted.map((w) => ({
    date: formatDate(w.date),
    weight: +fromKg(w.weight, unit).toFixed(1),
  }))

  const latest = sorted[sorted.length - 1]
  const first = sorted[0]
  const totalChange = latest && first ? fromKg(latest.weight - first.weight, unit) : 0
  const currentBmi = latest ? calcBMI(latest.weight, profile.heightCm) : null
  const bmiCat = bmiCategory(currentBmi)

  function handleAdd() {
    const num = parseFloat(value)
    if (!num || num <= 0) return
    const kg = toKg(num, entryUnit)
    const entry: WeightEntry = {
      id: uid(),
      date,
      weight: kg,
      unit: entryUnit,
      bmi: calcBMI(kg, profile.heightCm),
    }
    setWeights((prev) => [...prev.filter((w) => w.date !== date), entry])
    setValue('')
    setDate(todayISO())
    setOpen(false)
  }

  function remove(id: string) {
    setWeights((prev) => prev.filter((w) => w.id !== id))
  }

  return (
    <div>
      <PageHeader
        title="Weight Tracker"
        subtitle="Track your progress and BMI over time."
        action={
          <Button onClick={() => setOpen(true)}>
            <Plus className="h-4 w-4" /> Add
          </Button>
        }
      />

      <div className="mb-6 grid grid-cols-3 gap-4">
        <div className="card p-4">
          <div className="mb-2 flex h-9 w-9 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
            <Scale className="h-4.5 w-4.5" />
          </div>
          <p className="text-xs font-medium text-slate-500">Current</p>
          <p className="text-lg font-extrabold text-slate-800">
            {latest ? `${fromKg(latest.weight, unit).toFixed(1)}` : '—'}
            <span className="ml-1 text-xs font-semibold text-slate-400">{unit}</span>
          </p>
        </div>
        <div className="card p-4">
          <div
            className={`mb-2 flex h-9 w-9 items-center justify-center rounded-xl ${
              totalChange <= 0 ? 'bg-brand-50 text-brand-600' : 'bg-rose-50 text-rose-600'
            }`}
          >
            {totalChange <= 0 ? (
              <TrendingDown className="h-4.5 w-4.5" />
            ) : (
              <TrendingUp className="h-4.5 w-4.5" />
            )}
          </div>
          <p className="text-xs font-medium text-slate-500">Total Change</p>
          <p className="text-lg font-extrabold text-slate-800">
            {totalChange <= 0 ? '' : '+'}
            {totalChange.toFixed(1)}
            <span className="ml-1 text-xs font-semibold text-slate-400">{unit}</span>
          </p>
        </div>
        <div className="card p-4">
          <div className="mb-2 flex h-9 w-9 items-center justify-center rounded-xl bg-sky-50 text-sky-600">
            <Scale className="h-4.5 w-4.5" />
          </div>
          <p className="text-xs font-medium text-slate-500">BMI</p>
          <p className="text-lg font-extrabold text-slate-800">{currentBmi ?? '—'}</p>
          <p className={`text-[11px] font-semibold ${bmiCat.color}`}>{bmiCat.label}</p>
        </div>
      </div>

      <div className="card mb-6 p-5">
        <h2 className="mb-4 text-sm font-bold text-slate-700">Progress Chart</h2>
        {chartData.length > 1 ? (
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData} margin={{ left: -18, right: 8, top: 8 }}>
                <defs>
                  <linearGradient id="weightFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#22c55e" stopOpacity={0.35} />
                    <stop offset="100%" stopColor="#22c55e" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#eef2f6" vertical={false} />
                <XAxis
                  dataKey="date"
                  tick={{ fontSize: 11, fill: '#94a3b8' }}
                  axisLine={false}
                  tickLine={false}
                  minTickGap={24}
                />
                <YAxis
                  tick={{ fontSize: 11, fill: '#94a3b8' }}
                  axisLine={false}
                  tickLine={false}
                  domain={['dataMin - 2', 'dataMax + 2']}
                  width={44}
                />
                <Tooltip
                  contentStyle={{
                    borderRadius: 16,
                    border: '1px solid #e2e8f0',
                    boxShadow: '0 8px 24px -8px rgba(16,24,40,0.15)',
                    fontSize: 12,
                  }}
                  formatter={(v) => [`${v as number} ${unit}`, "Weight"]}
                />
                <Area
                  type="monotone"
                  dataKey="weight"
                  stroke="#16a34a"
                  strokeWidth={2.5}
                  fill="url(#weightFill)"
                  dot={{ r: 3, fill: '#16a34a' }}
                  activeDot={{ r: 5 }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        ) : (
          <p className="py-10 text-center text-sm text-slate-400">
            Add at least two entries to see your progress chart.
          </p>
        )}
      </div>

      <div className="card p-5">
        <h2 className="mb-3 text-sm font-bold text-slate-700">History</h2>
        <div className="divide-y divide-slate-100">
          {[...sorted].reverse().map((w) => (
            <div key={w.id} className="flex items-center justify-between py-3">
              <div>
                <p className="text-sm font-semibold text-slate-800">
                  {fromKg(w.weight, unit).toFixed(1)} {unit}
                </p>
                <p className="text-xs text-slate-400">{formatDate(w.date)}</p>
              </div>
              <div className="flex items-center gap-3">
                <Badge color="sky">BMI {w.bmi ?? '—'}</Badge>
                <button
                  onClick={() => remove(w.id)}
                  className="rounded-lg p-2 text-slate-300 transition hover:bg-rose-50 hover:text-rose-500"
                  aria-label="Delete entry"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
          {sorted.length === 0 && (
            <p className="py-6 text-center text-sm text-slate-400">No entries yet.</p>
          )}
        </div>
      </div>

      <Modal open={open} onClose={() => setOpen(false)} title="Add Weight Entry">
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <Input
              label="Weight"
              type="number"
              inputMode="decimal"
              placeholder="e.g. 74.5"
              value={value}
              onChange={(e) => setValue(e.target.value)}
            />
            <Select
              label="Unit"
              value={entryUnit}
              onChange={(e) => setEntryUnit(e.target.value as WeightUnit)}
            >
              <option value="kg">Kilograms (kg)</option>
              <option value="lb">Pounds (lb)</option>
            </Select>
          </div>
          <Input
            label="Date"
            type="date"
            value={date}
            max={todayISO()}
            onChange={(e) => setDate(e.target.value)}
          />
          {value && parseFloat(value) > 0 && (
            <div className="rounded-2xl bg-brand-50 px-4 py-3 text-sm text-brand-700">
              Calculated BMI:{' '}
              <span className="font-bold">
                {calcBMI(toKg(parseFloat(value), entryUnit), profile.heightCm) ?? '—'}
              </span>
            </div>
          )}
          <div className="flex gap-3 pt-2">
            <Button variant="secondary" className="flex-1" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button className="flex-1" onClick={handleAdd}>
              Save Entry
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  )
}
