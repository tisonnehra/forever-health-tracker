import { createContext, useContext, type ReactNode } from 'react'
import { useLocalStorage } from '@/hooks/useLocalStorage'
import { STORAGE_KEYS } from '@/lib/storageKeys'
import {
  seedChat,
  seedMedical,
  seedProfile,
  seedReports,
  seedVaccinations,
  seedWeights,
} from '@/lib/seed'
import type {
  ChatMessage,
  HealthReport,
  MedicalRecord,
  Profile,
  Settings,
  Vaccination,
  WeightEntry,
} from '@/types'

interface AppContextValue {
  weights: WeightEntry[]
  setWeights: (v: WeightEntry[] | ((p: WeightEntry[]) => WeightEntry[])) => void
  reports: HealthReport[]
  setReports: (v: HealthReport[] | ((p: HealthReport[]) => HealthReport[])) => void
  medical: MedicalRecord[]
  setMedical: (v: MedicalRecord[] | ((p: MedicalRecord[]) => MedicalRecord[])) => void
  vaccinations: Vaccination[]
  setVaccinations: (v: Vaccination[] | ((p: Vaccination[]) => Vaccination[])) => void
  chat: ChatMessage[]
  setChat: (v: ChatMessage[] | ((p: ChatMessage[]) => ChatMessage[])) => void
  profile: Profile
  setProfile: (v: Profile | ((p: Profile) => Profile)) => void
  settings: Settings
  setSettings: (v: Settings | ((p: Settings) => Settings)) => void
}

const AppContext = createContext<AppContextValue | null>(null)

const defaultSettings: Settings = { units: 'kg', privacyAnalytics: true }

export function AppProvider({ children }: { children: ReactNode }) {
  const [weights, setWeights] = useLocalStorage<WeightEntry[]>(STORAGE_KEYS.weights, seedWeights)
  const [reports, setReports] = useLocalStorage<HealthReport[]>(STORAGE_KEYS.reports, seedReports)
  const [medical, setMedical] = useLocalStorage<MedicalRecord[]>(STORAGE_KEYS.medical, seedMedical)
  const [vaccinations, setVaccinations] = useLocalStorage<Vaccination[]>(
    STORAGE_KEYS.vaccinations,
    seedVaccinations,
  )
  const [chat, setChat] = useLocalStorage<ChatMessage[]>(STORAGE_KEYS.chat, seedChat)
  const [profile, setProfile] = useLocalStorage<Profile>(STORAGE_KEYS.profile, seedProfile)
  const [settings, setSettings] = useLocalStorage<Settings>(STORAGE_KEYS.settings, defaultSettings)

  return (
    <AppContext.Provider
      value={{
        weights,
        setWeights,
        reports,
        setReports,
        medical,
        setMedical,
        vaccinations,
        setVaccinations,
        chat,
        setChat,
        profile,
        setProfile,
        settings,
        setSettings,
      }}
    >
      {children}
    </AppContext.Provider>
  )
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}
