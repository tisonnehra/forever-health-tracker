export type WeightUnit = 'kg' | 'lb'

export interface WeightEntry {
  id: string
  date: string // ISO date
  weight: number // stored in kg
  unit: WeightUnit // unit it was entered in
  bmi: number | null
}

export interface HealthReport {
  id: string
  title: string
  type: string
  date: string
  fileName: string
  status: 'analyzed' | 'pending'
  summary: string
}

export type MedicalCategory = 'disease' | 'surgery' | 'allergy'

export type MedicalStatus = 'active' | 'resolved' | 'ongoing' | 'monitoring'

export interface MedicalRecord {
  id: string
  category: MedicalCategory
  name: string
  doctor: string
  status: MedicalStatus
  note: string
  date: string
}

export interface Vaccination {
  id: string
  name: string
  date: string
  hospital: string
  nextDue: string
  notes: string
}

export interface ChatMessage {
  id: string
  role: 'user' | 'assistant'
  content: string
  time: string
}

export interface TimelineEvent {
  id: string
  type: 'weight' | 'report' | 'ai' | 'vaccine' | 'medical'
  title: string
  description: string
  date: string
}

export type Gender = 'male' | 'female' | 'other' | 'prefer-not-to-say' | ''

export interface Profile {
  name: string
  dob: string // ISO date
  age: number
  gender: Gender
  heightCm: number
  weightUnit: WeightUnit
  bloodGroup: string
  doctorNotes: string
  onboarded: boolean
}

export interface Settings {
  units: WeightUnit
  privacyAnalytics: boolean
}
