import { useState } from 'react'
import { motion } from 'framer-motion'
import { HeartPulse } from 'lucide-react'
import { useApp } from '@/context/AppContext'
import { Button } from '@/components/ui/Button'
import { Input, Select } from '@/components/ui/Input'
import { ageFromDob, todayISO } from '@/lib/utils'
import type { Gender, WeightUnit } from '@/types'

/**
 * First-launch onboarding. Collects the user's core profile and persists it
 * (via AppContext → localStorage). Shown until `profile.onboarded` is true.
 */
export function Onboarding() {
  const { setProfile, setSettings } = useApp()

  const [name, setName] = useState('')
  const [dob, setDob] = useState('')
  const [height, setHeight] = useState('')
  const [gender, setGender] = useState<Gender>('')
  const [unit, setUnit] = useState<WeightUnit>('kg')
  const [error, setError] = useState('')

  function complete() {
    const trimmed = name.trim()
    const h = parseFloat(height)
    if (!trimmed) {
      setError('Please enter your name.')
      return
    }
    if (!dob) {
      setError('Please select your date of birth.')
      return
    }
    if (!h || h <= 0) {
      setError('Please enter a valid height in cm.')
      return
    }

    setProfile((p) => ({
      ...p,
      name: trimmed,
      dob,
      age: ageFromDob(dob),
      gender,
      heightCm: h,
      weightUnit: unit,
      onboarded: true,
    }))
    setSettings((s) => ({ ...s, units: unit }))
  }

  return (
    <div className="fixed inset-0 z-[60] flex items-end justify-center p-0 sm:items-center sm:p-6">
      <div className="absolute inset-0 bg-slate-900/50 backdrop-blur-sm" />
      <motion.div
        className="relative z-10 w-full max-w-lg rounded-t-3xl bg-white p-6 shadow-card sm:rounded-3xl sm:p-8"
        initial={{ y: 48, opacity: 0, scale: 0.98 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        transition={{ type: 'spring', damping: 26, stiffness: 300 }}
      >
        <div className="mb-6 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-3xl bg-brand-500 text-white shadow-glow">
            <HeartPulse className="h-8 w-8" />
          </div>
          <h2 className="text-xl font-extrabold text-slate-800">Welcome to Forever Health</h2>
          <p className="mt-1 text-sm text-slate-500">
            Let&apos;s set up your profile. Everything stays private on this device.
          </p>
        </div>

        <div className="space-y-4">
          <Input
            label="Full name"
            placeholder="e.g. Jordan Lee"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <div className="grid grid-cols-2 gap-3">
            <Input
              label="Date of birth"
              type="date"
              value={dob}
              max={todayISO()}
              onChange={(e) => setDob(e.target.value)}
            />
            <Input
              label="Height (cm)"
              type="number"
              inputMode="decimal"
              placeholder="e.g. 172"
              value={height}
              onChange={(e) => setHeight(e.target.value)}
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Select
              label="Gender (optional)"
              value={gender}
              onChange={(e) => setGender(e.target.value as Gender)}
            >
              <option value="">Prefer not to say</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </Select>
            <Select
              label="Preferred weight unit"
              value={unit}
              onChange={(e) => setUnit(e.target.value as WeightUnit)}
            >
              <option value="kg">Kilograms (kg)</option>
              <option value="lb">Pounds (lb)</option>
            </Select>
          </div>

          {error && (
            <p className="rounded-xl bg-rose-50 px-3 py-2 text-sm font-medium text-rose-600">
              {error}
            </p>
          )}

          <Button className="mt-2 w-full" size="lg" onClick={complete}>
            Get Started
          </Button>
        </div>
      </motion.div>
    </div>
  )
}
