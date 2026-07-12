import { useRef, useState } from 'react'
import {
  FileText,
  Image as ImageIcon,
  Plus,
  Sparkles,
  Trash2,
  UploadCloud,
} from 'lucide-react'
import { motion } from 'framer-motion'
import { useApp } from '@/context/AppContext'
import { PageHeader } from '@/components/ui/PageHeader'
import { Button } from '@/components/ui/Button'
import { Input, Select } from '@/components/ui/Input'
import { Modal } from '@/components/ui/Modal'
import { Badge } from '@/components/ui/Badge'
import { formatDate, todayISO, uid } from '@/lib/utils'
import type { HealthReport } from '@/types'

const REPORT_TYPES = ['Blood Test', 'Imaging', 'Prescription', 'Cardiology', 'Other']

export function HealthReports() {
  const { reports, setReports } = useApp()
  const fileRef = useRef<HTMLInputElement>(null)

  const [open, setOpen] = useState(false)
  const [title, setTitle] = useState('')
  const [type, setType] = useState(REPORT_TYPES[0])
  const [fileName, setFileName] = useState('')

  const sorted = [...reports].sort((a, b) => b.date.localeCompare(a.date))

  function openWithFile(name: string) {
    setFileName(name)
    setTitle(name.replace(/\.[^.]+$/, ''))
    setOpen(true)
  }

  function handleAdd() {
    if (!title.trim()) return
    const report: HealthReport = {
      id: uid(),
      title: title.trim(),
      type,
      date: todayISO(),
      fileName: fileName || 'manual-entry',
      status: 'pending',
      summary: 'Awaiting AI analysis.',
    }
    setReports((prev) => [report, ...prev])
    setTitle('')
    setType(REPORT_TYPES[0])
    setFileName('')
    setOpen(false)
  }

  function remove(id: string) {
    setReports((prev) => prev.filter((r) => r.id !== id))
  }

  return (
    <div>
      <PageHeader
        title="Health Reports"
        subtitle="Upload and organize your medical reports."
        action={
          <Button onClick={() => setOpen(true)}>
            <Plus className="h-4 w-4" /> Add
          </Button>
        }
      />

      {/* Upload area */}
      <motion.button
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        onClick={() => fileRef.current?.click()}
        className="mb-6 flex w-full flex-col items-center justify-center rounded-3xl border-2 border-dashed border-brand-200 bg-brand-50/40 px-6 py-10 text-center transition hover:border-brand-400 hover:bg-brand-50"
      >
        <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-500 text-white shadow-glow">
          <UploadCloud className="h-7 w-7" />
        </div>
        <p className="text-sm font-bold text-slate-700">Upload a report</p>
        <p className="mt-1 text-xs text-slate-500">PDF, PNG or JPG — tap to browse</p>
        <input
          ref={fileRef}
          type="file"
          accept=".pdf,image/*"
          className="hidden"
          onChange={(e) => {
            const f = e.target.files?.[0]
            if (f) openWithFile(f.name)
            e.target.value = ''
          }}
        />
      </motion.button>

      {/* AI analysis placeholder */}
      <div className="mb-6 flex items-start gap-4 rounded-3xl border border-violet-100 bg-violet-50/50 p-5">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-violet-100 text-violet-600">
          <Sparkles className="h-5 w-5" />
        </div>
        <div>
          <p className="text-sm font-bold text-slate-700">AI Report Analysis</p>
          <p className="mt-1 text-sm text-slate-500">
            AI-powered insights from your reports will appear here in a future update.
          </p>
        </div>
      </div>

      <h2 className="mb-3 text-sm font-bold text-slate-700">Recent Reports</h2>
      <div className="grid gap-4 sm:grid-cols-2">
        {sorted.map((r, i) => (
          <motion.div
            key={r.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.04 }}
            className="card flex flex-col p-5"
          >
            <div className="mb-3 flex items-start justify-between">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-sky-50 text-sky-600">
                {r.type === 'Imaging' ? (
                  <ImageIcon className="h-5 w-5" />
                ) : (
                  <FileText className="h-5 w-5" />
                )}
              </div>
              <Badge color={r.status === 'analyzed' ? 'green' : 'amber'}>
                {r.status === 'analyzed' ? 'Analyzed' : 'Pending'}
              </Badge>
            </div>
            <p className="text-sm font-bold text-slate-800">{r.title}</p>
            <p className="text-xs text-slate-400">
              {r.type} · {formatDate(r.date)}
            </p>
            <p className="mt-2 line-clamp-2 flex-1 text-sm text-slate-500">{r.summary}</p>
            <div className="mt-3 flex items-center justify-between">
              <span className="truncate text-xs text-slate-400">{r.fileName}</span>
              <button
                onClick={() => remove(r.id)}
                className="rounded-lg p-2 text-slate-300 transition hover:bg-rose-50 hover:text-rose-500"
                aria-label="Delete report"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        ))}
      </div>
      {sorted.length === 0 && (
        <p className="py-8 text-center text-sm text-slate-400">No reports yet.</p>
      )}

      <Modal open={open} onClose={() => setOpen(false)} title="Add Report">
        <div className="space-y-4">
          <Input
            label="Report title"
            placeholder="e.g. Complete Blood Count"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <Select label="Type" value={type} onChange={(e) => setType(e.target.value)}>
            {REPORT_TYPES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </Select>
          {fileName && (
            <div className="rounded-2xl bg-slate-50 px-4 py-3 text-sm text-slate-600">
              Attached: <span className="font-semibold">{fileName}</span>
            </div>
          )}
          <div className="flex gap-3 pt-2">
            <Button variant="secondary" className="flex-1" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button className="flex-1" onClick={handleAdd}>
              Save Report
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  )
}
