import { useState } from 'react'
import {
  ChevronRight,
  Download,
  HeartPulse,
  Info,
  Palette,
  Ruler,
  ShieldCheck,
  Trash2,
  User,
} from 'lucide-react'
import type { ComponentType, ReactNode } from 'react'
import { motion } from 'framer-motion'
import { useApp } from '@/context/AppContext'
import { PageHeader } from '@/components/ui/PageHeader'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Modal } from '@/components/ui/Modal'
import { STORAGE_KEYS } from '@/lib/storageKeys'
import type { WeightUnit } from '@/types'

function Row({
  icon: Icon,
  title,
  description,
  children,
}: {
  icon: ComponentType<{ className?: string }>
  title: string
  description?: string
  children?: ReactNode
}) {
  return (
    <div className="flex items-center gap-4 py-3.5">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-slate-100 text-slate-600">
        <Icon className="h-5 w-5" />
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-sm font-semibold text-slate-800">{title}</p>
        {description && <p className="text-xs text-slate-400">{description}</p>}
      </div>
      {children}
    </div>
  )
}

export function Settings() {
  const { profile, setProfile, settings, setSettings } = useApp()
  const [editOpen, setEditOpen] = useState(false)
  const [aboutOpen, setAboutOpen] = useState(false)
  const [name, setName] = useState(profile.name)
  const [age, setAge] = useState(String(profile.age))
  const [height, setHeight] = useState(String(profile.heightCm))

  function saveProfile() {
    setProfile((p) => ({
      ...p,
      name: name.trim() || p.name,
      age: parseInt(age) || p.age,
      heightCm: parseFloat(height) || p.heightCm,
    }))
    setEditOpen(false)
  }

  function exportData() {
    const data: Record<string, unknown> = {}
    Object.values(STORAGE_KEYS).forEach((key) => {
      const raw = localStorage.getItem(key)
      if (raw) data[key] = JSON.parse(raw)
    })
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'forever-health-data.json'
    a.click()
    URL.revokeObjectURL(url)
  }

  function clearAll() {
    if (!confirm('This will erase all locally stored data and reload the app. Continue?')) return
    Object.values(STORAGE_KEYS).forEach((key) => localStorage.removeItem(key))
    window.location.href = '/'
  }

  const initials = profile.name
    .split(' ')
    .map((n) => n[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()

  return (
    <div>
      <PageHeader title="Profile & Settings" subtitle="Manage your account and preferences." />

      {/* Profile card */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="card mb-6 flex items-center gap-4 bg-gradient-to-br from-brand-500 to-brand-600 p-6 text-white"
      >
        <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-white/20 text-xl font-extrabold">
          {initials}
        </div>
        <div className="flex-1">
          <p className="text-lg font-extrabold">{profile.name}</p>
          <p className="text-sm text-brand-50">
            {profile.age} yrs · {profile.heightCm} cm · {profile.bloodGroup}
          </p>
        </div>
        <Button
          variant="secondary"
          size="sm"
          onClick={() => {
            setName(profile.name)
            setAge(String(profile.age))
            setHeight(String(profile.heightCm))
            setEditOpen(true)
          }}
        >
          Edit
        </Button>
      </motion.div>

      {/* Preferences */}
      <div className="card mb-6 divide-y divide-slate-100 p-5">
        <p className="pb-2 text-xs font-bold uppercase tracking-wide text-slate-400">Preferences</p>
        <Row icon={Palette} title="Theme" description="Light mode (dark mode coming soon)">
          <span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700">
            Light
          </span>
        </Row>
        <Row icon={Ruler} title="Units" description="Default weight unit">
          <div className="flex rounded-xl bg-slate-100 p-0.5">
            {(['kg', 'lb'] as WeightUnit[]).map((u) => (
              <button
                key={u}
                onClick={() => setSettings((s) => ({ ...s, units: u }))}
                className={`rounded-lg px-3 py-1.5 text-xs font-bold uppercase transition ${
                  settings.units === u ? 'bg-white text-brand-600 shadow-sm' : 'text-slate-500'
                }`}
              >
                {u}
              </button>
            ))}
          </div>
        </Row>
      </div>

      {/* Privacy & data */}
      <div className="card mb-6 divide-y divide-slate-100 p-5">
        <p className="pb-2 text-xs font-bold uppercase tracking-wide text-slate-400">
          Privacy & Data
        </p>
        <Row
          icon={ShieldCheck}
          title="Usage analytics"
          description="Help improve the app anonymously"
        >
          <button
            onClick={() => setSettings((s) => ({ ...s, privacyAnalytics: !s.privacyAnalytics }))}
            className={`relative h-6 w-11 rounded-full transition ${
              settings.privacyAnalytics ? 'bg-brand-500' : 'bg-slate-300'
            }`}
            aria-label="Toggle analytics"
          >
            <span
              className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${
                settings.privacyAnalytics ? 'left-[1.4rem]' : 'left-0.5'
              }`}
            />
          </button>
        </Row>
        <button onClick={exportData} className="w-full text-left">
          <Row icon={Download} title="Export data" description="Download all your data as JSON">
            <ChevronRight className="h-5 w-5 text-slate-300" />
          </Row>
        </button>
        <button onClick={clearAll} className="w-full text-left">
          <Row icon={Trash2} title="Clear all data" description="Erase everything on this device">
            <ChevronRight className="h-5 w-5 text-slate-300" />
          </Row>
        </button>
      </div>

      {/* About */}
      <div className="card divide-y divide-slate-100 p-5">
        <p className="pb-2 text-xs font-bold uppercase tracking-wide text-slate-400">About</p>
        <button onClick={() => setAboutOpen(true)} className="w-full text-left">
          <Row icon={Info} title="About Forever Health Tracker" description="Version 1.0.0">
            <ChevronRight className="h-5 w-5 text-slate-300" />
          </Row>
        </button>
      </div>

      <p className="mt-6 text-center text-xs text-slate-400">
        Made with 💚 · Forever Health Tracker v1.0.0
      </p>

      {/* Edit profile modal */}
      <Modal open={editOpen} onClose={() => setEditOpen(false)} title="Edit Profile">
        <div className="space-y-4">
          <Input label="Full name" value={name} onChange={(e) => setName(e.target.value)} />
          <div className="grid grid-cols-2 gap-3">
            <Input label="Age" type="number" value={age} onChange={(e) => setAge(e.target.value)} />
            <Input
              label="Height (cm)"
              type="number"
              value={height}
              onChange={(e) => setHeight(e.target.value)}
            />
          </div>
          <div className="flex gap-3 pt-2">
            <Button variant="secondary" className="flex-1" onClick={() => setEditOpen(false)}>
              Cancel
            </Button>
            <Button className="flex-1" onClick={saveProfile}>
              Save
            </Button>
          </div>
        </div>
      </Modal>

      {/* About modal */}
      <Modal open={aboutOpen} onClose={() => setAboutOpen(false)} title="About">
        <div className="text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-3xl bg-brand-500 text-white shadow-glow">
            <HeartPulse className="h-8 w-8" />
          </div>
          <h3 className="text-lg font-extrabold text-slate-800">Forever Health Tracker</h3>
          <p className="text-sm font-medium text-brand-600">Version 1.0.0</p>
          <p className="mt-3 text-sm text-slate-500">
            Your premium personal health companion. Track your weight, reports, vaccinations and
            medical history — all stored privately on your device. Smart AI features are coming
            soon.
          </p>
          <div className="mt-4 flex items-center justify-center gap-2 text-xs text-slate-400">
            <User className="h-4 w-4" /> All data stays on this device.
          </div>
        </div>
      </Modal>
    </div>
  )
}
