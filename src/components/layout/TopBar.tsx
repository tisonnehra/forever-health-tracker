import { HeartPulse } from 'lucide-react'
import { useApp } from '@/context/AppContext'

export function TopBar() {
  const { profile } = useApp()
  const initials = profile.name
    .split(' ')
    .map((n) => n[0])
    .slice(0, 2)
    .join('')
    .toUpperCase()

  return (
    <header className="sticky top-0 z-30 flex items-center justify-between border-b border-slate-100 bg-white/80 px-4 py-3 backdrop-blur-lg lg:hidden">
      <div className="flex items-center gap-2.5">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-500 text-white">
          <HeartPulse className="h-5 w-5" />
        </div>
        <span className="text-base font-extrabold text-slate-800">Forever Health</span>
      </div>
      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-100 text-sm font-bold text-brand-700">
        {initials}
      </div>
    </header>
  )
}
