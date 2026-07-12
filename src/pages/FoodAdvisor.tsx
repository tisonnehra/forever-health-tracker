import { useState } from 'react'
import { Coffee, Moon, Salad, Sparkles, Sun, Sunset, Trash2 } from 'lucide-react'
import type { ComponentType } from 'react'
import { motion } from 'framer-motion'
import { useLocalStorage } from '@/hooks/useLocalStorage'
import { STORAGE_KEYS } from '@/lib/storageKeys'
import { PageHeader } from '@/components/ui/PageHeader'
import { Button } from '@/components/ui/Button'
import { Textarea } from '@/components/ui/Input'
import { todayISO, uid } from '@/lib/utils'

type MealType = 'breakfast' | 'lunch' | 'dinner' | 'snack'

interface Meal {
  id: string
  type: MealType
  text: string
  date: string
}

const MEALS: { key: MealType; label: string; icon: ComponentType<{ className?: string }>; color: string }[] = [
  { key: 'breakfast', label: 'Breakfast', icon: Coffee, color: 'bg-amber-50 text-amber-600' },
  { key: 'lunch', label: 'Lunch', icon: Sun, color: 'bg-brand-50 text-brand-600' },
  { key: 'dinner', label: 'Dinner', icon: Sunset, color: 'bg-sky-50 text-sky-600' },
  { key: 'snack', label: 'Snacks', icon: Moon, color: 'bg-violet-50 text-violet-600' },
]

export function FoodAdvisor() {
  const [meals, setMeals] = useLocalStorage<Meal[]>(STORAGE_KEYS.meals, [])
  const [drafts, setDrafts] = useState<Record<MealType, string>>({
    breakfast: '',
    lunch: '',
    dinner: '',
    snack: '',
  })

  const today = todayISO()
  const todaysMeals = meals.filter((m) => m.date === today)

  function addMeal(type: MealType) {
    const text = drafts[type].trim()
    if (!text) return
    setMeals((prev) => [...prev, { id: uid(), type, text, date: today }])
    setDrafts((d) => ({ ...d, [type]: '' }))
  }

  function remove(id: string) {
    setMeals((prev) => prev.filter((m) => m.id !== id))
  }

  return (
    <div>
      <PageHeader
        title="AI Food Advisor"
        subtitle="Log today's meals and get smart suggestions."
      />

      <div className="space-y-4">
        {MEALS.map(({ key, label, icon: Icon, color }) => {
          const items = todaysMeals.filter((m) => m.type === key)
          return (
            <motion.div
              key={key}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="card p-5"
            >
              <div className="mb-3 flex items-center gap-2.5">
                <span className={`flex h-9 w-9 items-center justify-center rounded-xl ${color}`}>
                  <Icon className="h-4.5 w-4.5" />
                </span>
                <h2 className="text-sm font-bold text-slate-700">{label}</h2>
              </div>

              {items.length > 0 && (
                <div className="mb-3 space-y-2">
                  {items.map((m) => (
                    <div
                      key={m.id}
                      className="flex items-center justify-between rounded-2xl bg-slate-50 px-3 py-2 text-sm text-slate-700"
                    >
                      <span>{m.text}</span>
                      <button
                        onClick={() => remove(m.id)}
                        className="rounded-lg p-1 text-slate-300 transition hover:text-rose-500"
                        aria-label="Remove meal"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}

              <div className="flex gap-2">
                <Textarea
                  rows={1}
                  className="flex-1 !py-2.5"
                  placeholder={`What did you have for ${label.toLowerCase()}?`}
                  value={drafts[key]}
                  onChange={(e) => setDrafts((d) => ({ ...d, [key]: e.target.value }))}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault()
                      addMeal(key)
                    }
                  }}
                />
                <Button variant="soft" size="sm" onClick={() => addMeal(key)}>
                  Add
                </Button>
              </div>
            </motion.div>
          )
        })}
      </div>

      {/* AI suggestions placeholder */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mt-6 overflow-hidden rounded-3xl border border-violet-100 bg-gradient-to-br from-violet-50 to-white p-6"
      >
        <div className="mb-3 flex items-center gap-2.5">
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-violet-100 text-violet-600">
            <Sparkles className="h-5 w-5" />
          </span>
          <div>
            <h2 className="text-sm font-bold text-slate-800">Smart Suggestions</h2>
            <p className="text-xs text-slate-500">Powered by AI · coming soon</p>
          </div>
        </div>
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-violet-200 bg-white/60 px-6 py-10 text-center">
          <Salad className="mb-3 h-8 w-8 text-violet-300" />
          <p className="text-sm font-semibold text-slate-600">AI suggestions will appear here.</p>
          <p className="mt-1 max-w-xs text-xs text-slate-400">
            Log your meals throughout the day and personalized nutrition tips will show up in a
            future update.
          </p>
        </div>
      </motion.div>
    </div>
  )
}
