import { useState } from 'react'
import {
  Activity,
  Droplet,
  HeartPulse,
  Pencil,
  Plus,
  Scissors,
  ShieldAlert,
  StickyNote,
  Trash2,
} from 'lucide-react'
import type { ComponentType } from 'react'
import { motion } from 'framer-motion'
import { useApp } from '@/context/AppContext'
import { PageHeader, EmptyState } from '@/components/ui/PageHeader'
import { Button } from '@/components/ui/Button'
import { Input, Select, Textarea } from '@/components/ui/Input'
import { Modal } from '@/components/ui/Modal'
import { Badge } from '@/components/ui/Badge'
import { formatDate, todayISO, uid } from '@/lib/utils'
import type { MedicalCategory, MedicalRecord } from '@/types'

const CATEGORIES: {
  key: MedicalCategory
  label: string
  icon: ComponentType<{ className?: string }>
  color: 'rose' | 'sky' | 'amber'
  iconClass: string
}[] = [
  { key: 'disease', label: 'Diseases', icon: Activity, color: 'rose', iconClass: 'bg-rose-50 text-rose-500' },
  { key: 'surgery', label: 'Surgeries', icon: Scissors, color: 'sky', iconClass: 'bg-sky-50 text-sky-500' },
  { key: 'allergy', label: 'Allergies', icon: ShieldAlert, color: 'amber', iconClass: 'bg-amber-50 text-amber-500' },
]

const BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-']

const emptyForm = { category: 'disease' as MedicalCategory, name: '', note: '', date: todayISO() }

export function MedicalHistory() {
  const { medical, setMedical, profile, setProfile } = useApp()

  const [open, setOpen] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [form, setForm] = useState(emptyForm)

  function openAdd(category: MedicalCategory) {
    setEditingId(null)
    setForm({ ...emptyForm, category })
    setOpen(true)
  }

  function openEdit(rec: MedicalRecord) {
    setEditingId(rec.id)
    setForm({ category: rec.category, name: rec.name, note: rec.note, date: rec.date })
    setOpen(true)
  }

  function save() {
    if (!form.name.trim()) return
    if (editingId) {
      setMedical((prev) =>
        prev.map((r) : MedicalRecord => (r.id === editingId ? { ...r, ...form, name: form.name.trim() } : r)),
      )
    } else {
      setMedical((prev) => [{ id: uid(), ...form, name: form.name.trim(), doctor: '', status: 'active' as const }, ...prev,])
    }
    setOpen(false)
    setForm(emptyForm)
    setEditingId(null)
  }

  function remove(id: string) {
    setMedical((prev) => prev.filter((r) => r.id !== id))
  }

  return (
    <div>
      <PageHeader title="Medical History" subtitle="Your complete medical record in one place." />

      {/* Profile essentials */}
      <div className="mb-6 grid gap-4 sm:grid-cols-2">
        <div className="card flex items-center gap-4 p-5">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-rose-50 text-rose-500">
            <Droplet className="h-6 w-6" />
          </div>
          <div className="flex-1">
            <p className="text-xs font-medium text-slate-500">Blood Group</p>
            <Select
              value={profile.bloodGroup}
              onChange={(e) => setProfile((p) => ({ ...p, bloodGroup: e.target.value }))}
              className="mt-1 !py-2 font-bold"
            >
              {BLOOD_GROUPS.map((g) => (
                <option key={g} value={g}>
                  {g}
                </option>
              ))}
            </Select>
          </div>
        </div>
        <div className="card flex items-center gap-4 p-5">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-50 text-brand-600">
            <HeartPulse className="h-6 w-6" />
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500">Records tracked</p>
            <p className="text-lg font-extrabold text-slate-800">{medical.length}</p>
          </div>
        </div>
      </div>

      {/* Doctor notes */}
      <div className="card mb-6 p-5">
        <div className="mb-3 flex items-center gap-2">
          <StickyNote className="h-4.5 w-4.5 text-brand-600" />
          <h2 className="text-sm font-bold text-slate-700">Doctor Notes</h2>
        </div>
        <Textarea
          rows={3}
          placeholder="Add general notes from your doctor…"
          value={profile.doctorNotes}
          onChange={(e) => setProfile((p) => ({ ...p, doctorNotes: e.target.value }))}
        />
        <p className="mt-2 text-xs text-slate-400">Saved automatically to this device.</p>
      </div>

      {/* Categories */}
      <div className="space-y-6">
        {CATEGORIES.map(({ key, label, icon: Icon, color, iconClass }) => {
          const items = medical.filter((m) => m.category === key)
          return (
            <div key={key}>
              <div className="mb-3 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span
                    className={`flex h-8 w-8 items-center justify-center rounded-xl ${iconClass}`}
                  >
                    <Icon className="h-4.5 w-4.5" />
                  </span>
                  <h2 className="text-sm font-bold text-slate-700">{label}</h2>
                  <Badge color={color}>{items.length}</Badge>
                </div>
                <Button variant="soft" size="sm" onClick={() => openAdd(key)}>
                  <Plus className="h-4 w-4" /> Add
                </Button>
              </div>

              {items.length === 0 ? (
                <p className="rounded-2xl border border-dashed border-slate-200 py-6 text-center text-sm text-slate-400">
                  No {label.toLowerCase()} recorded.
                </p>
              ) : (
                <div className="grid gap-3 sm:grid-cols-2">
                  {items.map((rec, i) => (
                    <motion.div
                      key={rec.id}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.04 }}
                      className="card flex items-start gap-3 p-4"
                    >
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-bold text-slate-800">{rec.name}</p>
                        {rec.note && (
                          <p className="mt-0.5 line-clamp-2 text-xs text-slate-500">{rec.note}</p>
                        )}
                        <p className="mt-1 text-xs text-slate-400">{formatDate(rec.date)}</p>
                      </div>
                      <div className="flex gap-1">
                        <button
                          onClick={() => openEdit(rec)}
                          className="rounded-lg p-1.5 text-slate-300 transition hover:bg-slate-100 hover:text-slate-600"
                          aria-label="Edit"
                        >
                          <Pencil className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => remove(rec.id)}
                          className="rounded-lg p-1.5 text-slate-300 transition hover:bg-rose-50 hover:text-rose-500"
                          aria-label="Delete"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>
          )
        })}
      </div>

      {medical.length === 0 && (
        <div className="mt-6">
          <EmptyState
            icon={<HeartPulse className="h-6 w-6" />}
            title="No medical records yet"
            description="Use the Add buttons above to record diseases, surgeries and allergies."
          />
        </div>
      )}

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title={editingId ? 'Edit Record' : 'Add Medical Record'}
      >
        <div className="space-y-4">
          <Select
            label="Category"
            value={form.category}
            onChange={(e) => setForm((f) => ({ ...f, category: e.target.value as MedicalCategory }))}
          >
            {CATEGORIES.map((c) => (
              <option key={c.key} value={c.key}>
                {c.label.replace(/s$/, '')}
              </option>
            ))}
          </Select>
          <Input
            label="Name"
            placeholder="e.g. Penicillin allergy"
            value={form.name}
            onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
          />
          <Textarea
            label="Notes"
            rows={2}
            placeholder="Additional details…"
            value={form.note}
            onChange={(e) => setForm((f) => ({ ...f, note: e.target.value }))}
          />
          <Input
            label="Date"
            type="date"
            value={form.date}
            max={todayISO()}
            onChange={(e) => setForm((f) => ({ ...f, date: e.target.value }))}
          />
          <div className="flex gap-3 pt-2">
            <Button variant="secondary" className="flex-1" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button className="flex-1" onClick={save}>
              {editingId ? 'Update' : 'Save'}
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  )
}
