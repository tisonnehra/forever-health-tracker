import type {
  ChatMessage,
  HealthReport,
  MedicalRecord,
  Profile,
  TimelineEvent,
  Vaccination,
  WeightEntry,
} from '@/types'
import { uid } from '@/lib/utils'

const DEFAULT_HEIGHT = 172

function iso(daysAgo: number): string {
  const d = new Date()
  d.setDate(d.getDate() - daysAgo)
  return d.toISOString().slice(0, 10)
}

/**
 * First-run profile. `onboarded: false` triggers the onboarding modal so the
 * user fills in their own details — no dummy "Alex" name.
 */
export const seedProfile: Profile = {
  name: '',
  dob: '',
  age: 0,
  gender: '',
  heightCm: DEFAULT_HEIGHT,
  weightUnit: 'kg',
  bloodGroup: 'O+',
  doctorNotes: '',
  onboarded: false,
}

export const seedWeights: WeightEntry[] = []

export const seedReports: HealthReport[] = []

export const seedMedical: MedicalRecord[] = []

export const seedVaccinations: Vaccination[] = []

export const seedChat: ChatMessage[] = [
  {
    id: uid(),
    role: 'assistant',
    content:
      "Hi! 👋 I'm your Forever Health assistant. Ask me anything about your health data, reports, or wellness goals.",
    time: iso(0),
  },
]

export const seedTimeline: TimelineEvent[] = []