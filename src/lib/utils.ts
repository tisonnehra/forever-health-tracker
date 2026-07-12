import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function uid(): string {
  return Math.random().toString(36).slice(2, 10) + Date.now().toString(36)
}

export function formatDate(iso: string): string {
  const d = new Date(iso)
  if (isNaN(d.getTime())) return iso
  return d.toLocaleDateString(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}

export function relativeDate(iso: string): string {
  const d = new Date(iso).getTime()
  const now = Date.now()
  const diff = Math.round((now - d) / 1000)
  const day = 86400
  if (diff < 60) return 'just now'
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`
  if (diff < day) return `${Math.floor(diff / 3600)}h ago`
  if (diff < day * 7) return `${Math.floor(diff / day)}d ago`
  return formatDate(iso)
}

export function todayISO(): string {
  return new Date().toISOString().slice(0, 10)
}

/** Whole-year age from a date of birth (ISO). Returns 0 when unknown/invalid. */
export function ageFromDob(dob: string): number {
  if (!dob) return 0
  const b = new Date(dob)
  if (isNaN(b.getTime())) return 0
  const now = new Date()
  let age = now.getFullYear() - b.getFullYear()
  const m = now.getMonth() - b.getMonth()
  if (m < 0 || (m === 0 && now.getDate() < b.getDate())) age--
  return age < 0 ? 0 : age
}

/** Convert a weight value in a given unit to kilograms. */
export function toKg(value: number, unit: 'kg' | 'lb'): number {
  return unit === 'kg' ? value : value * 0.453592
}

/** Convert kilograms to the target display unit. */
export function fromKg(kg: number, unit: 'kg' | 'lb'): number {
  return unit === 'kg' ? kg : kg / 0.453592
}

/** BMI from weight (kg) and height (cm). */
export function calcBMI(kg: number, heightCm: number): number | null {
  if (!heightCm || heightCm <= 0) return null
  const m = heightCm / 100
  return +(kg / (m * m)).toFixed(1)
}

export function bmiCategory(bmi: number | null): {
  label: string
  color: string
} {
  if (bmi === null) return { label: '—', color: 'text-slate-400' }
  if (bmi < 18.5) return { label: 'Underweight', color: 'text-sky-500' }
  if (bmi < 25) return { label: 'Healthy', color: 'text-brand-600' }
  if (bmi < 30) return { label: 'Overweight', color: 'text-amber-500' }
  return { label: 'Obese', color: 'text-rose-500' }
}

export function greeting(): string {
  const h = new Date().getHours()
  if (h < 12) return 'Good morning'
  if (h < 18) return 'Good afternoon'
  return 'Good evening'
}
