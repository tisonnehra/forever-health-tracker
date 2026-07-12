import { useState } from 'react'
import { CalendarClock, Hospital, Pencil, Plus, Syringe, Trash2 } from 'lucide-react'
import { motion } from 'framer-motion'
import { useApp } from '@/context/AppContext'
import { PageHeader, EmptyState } from '@/components/ui/PageHeader'
import { Button } from '@/components/ui/Button'
import { Input, Textarea } from '@/components/ui/Input'
import { Modal } from '@/components/ui/Modal'
import { Badge } from '@/components/ui/Badge'
import { formatDate, todayISO, uid } from '@/lib/utils'
import type { Vaccination as VaccinationType } from '@/types'

const emptyForm = {
  name: '',
  date: todayISO(),
  hospital: '',
  nextDue: '',
  notes: '',
}

function dueStatus(nextDue: string): { label: string; color: 'green' | 'amber' | 'rose' } {
  if (!nextDue) return { label: 'No due date', color: 'green' }
  const diff = new Date(nextDue).getTime() - Date.now()
  const days = Math.round(diff / 86400000)
  if (days < 0) return { label: 'Overdue', color: 'rose' }
  if (days <= 30) return { label: `Due in ${days}d`, color: 'amber' }
  return { label: `Due ${formatDate(nextDue)}`, color: 'green' }
}

export function Vaccination() {
  const { vaccinations, setVaccinations } = useApp()

  const [open, setOpen] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [form, setForm] = useState(emptyForm)

  const sorted = [...vaccinations].sort((a, b) => b.date.localeCompare(a.date))

  function openAdd() {
    setEditingId(null)
    setForm(emptyForm)
    setOpen(true)
  }

  function openEdit(v: VaccinationType) {
    setEditingId(v.id)
    setForm({
      name: v.name,
      date: v.date,
      hospital: v.hospital,
      nextDue: v.nextDue,
      notes: v.notes,
    })
    setOpen(true)
  }

  function save() {
    if (!form.name.trim()) return
    if (editingId) {
      setVaccinations((prev) =>
        prev.map((v) => (v.id === editingId ? { ...v, ...form, name: form.name.trim() } : v)),
      )
    } else {
      setVaccinations((prev) => [{ id: uid(), ...form, name: form.name.trim() }, ...prev])
    }
    setOpen(false)
    setForm(emptyForm)
    setEditingId(null)
  }

  function remove(id: string) {
    setVaccinations((prev) => prev.filter((v) => v.id !== id))
  }

  return (
    <div>
      <PageHeader
        title="Vaccination Record"
        subtitle="Keep every dose and booster on schedule."
        action={
          <Button onClick={openAdd}>
            <Plus className="h-4 w-4" /> Add
          </Button>
        }
      />

      {sorted.length === 0 ? (
        <EmptyState
          icon={<Syringe className="h-6 w-6" />}
          title="No vaccinations recorded"
          description="Add your first vaccine to track dates, hospitals and upcoming boosters."
        />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {sorted.map((v, i) => {
            const status = dueStatus(v.nextDue)
            return (
              <motion.div
                key={v.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.04 }}
                className="card p-5"
              >
                <div className="mb-3 flex items-start justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-50 text-brand-600">
                    <Syringe className="h-5 w-5" />
                  </div>
                  <Badge color={status.color}>{status.label}</Badge>
                </div>
                <p className="text-sm font-bold text-slate-800">{v.name}</p>
                <p className="text-xs text-slate-400">Administered {formatDate(v.date)}</p>

                <div className="mt-3 space-y-1.5 text-sm">
                  {v.hospital && (
                    <div className="flex items-center gap-2 text-slate-600">
                      <Hospital className="h-4 w-4 text-slate-400" />
                      {v.hospital}
                    </div>
                  )}
                  {v.nextDue && (
                    <div className="flex items-center gap-2 text-slate-600">
                      <CalendarClock className="h-4 w-4 text-slate-400" />
                      Next due {formatDate(v.nextDue)}
                    </div>
                  )}
                </div>

                {v.notes && (
                  <p className="mt-2 rounded-2xl bg-slate-50 px-3 py-2 text-xs text-slate-500">
                    {v.notes}
                  </p>
                )}

                <div className="mt-3 flex justify-end gap-1">
                  <button
                    onClick={() => openEdit(v)}
                    className="rounded-lg p-1.5 text-slate-300 transition hover:bg-slate-100 hover:text-slate-600"
                    aria-label="Edit"
                  >
                    <Pencil className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => remove(v.id)}
                    className="rounded-lg p-1.5 text-slate-300 transition hover:bg-rose-50 hover:text-rose-500"
                    aria-label="Delete"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </motion.div>
            )
          })}
        </div>
      )}

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title={editingId ? 'Edit Vaccination' : 'Add Vaccination'}
      >
        <div className="space-y-4">
          <Input
            label="Vaccine name"
            placeholder="e.g. Influenza (Flu Shot)"
            value={form.name}
            onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
          />
          <div className="grid grid-cols-2 gap-3">
            <Input
              label="Date given"
              type="date"
              value={form.date}
              max={todayISO()}
              onChange={(e) => setForm((f) => ({ ...f, date: e.target.value }))}
            />
            <Input
              label="Next due date"
              type="date"
              value={form.nextDue}
              onChange={(e) => setForm((f) => ({ ...f, nextDue: e.target.value }))}
            />
          </div>
          <Input
            label="Hospital / Clinic"
            placeholder="e.g. City Health Clinic"
            value={form.hospital}
            onChange={(e) => setForm((f) => ({ ...f, hospital: e.target.value }))}
          />
          <Textarea
            label="Notes"
            rows={2}
            placeholder="Optional notes…"
            value={form.notes}
            onChange={(e) => setForm((f) => ({ ...f, notes: e.target.value }))}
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
