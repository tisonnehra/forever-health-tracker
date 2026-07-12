import {
  Activity,
  Bot,
  FileText,
  LayoutDashboard,
  Salad,
  Settings as SettingsIcon,
  Stethoscope,
  Syringe,
  User,
  Weight,
} from 'lucide-react'
import type { ComponentType } from 'react'

export interface NavItem {
  to: string
  label: string
  icon: ComponentType<{ className?: string }>
  /** Show in the compact bottom bar on mobile. */
  primary?: boolean
}

export const NAV_ITEMS: NavItem[] = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard, primary: true },
  { to: '/timeline', label: 'Timeline', icon: Activity, primary: true },
  { to: '/reports', label: 'Reports', icon: FileText, primary: true },
  { to: '/chat', label: 'AI Chat', icon: Bot, primary: true },
  { to: '/settings', label: 'Profile', icon: User, primary: true },
  { to: '/weight', label: 'Weight Tracker', icon: Weight },
  { to: '/medical', label: 'Medical History', icon: Stethoscope },
  { to: '/vaccination', label: 'Vaccinations', icon: Syringe },
  { to: '/food', label: 'AI Food Advisor', icon: Salad },
  { to: '/settings', label: 'Settings', icon: SettingsIcon },
]
