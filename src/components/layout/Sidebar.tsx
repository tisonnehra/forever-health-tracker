import { NavLink } from 'react-router-dom'
import { HeartPulse } from 'lucide-react'
import { NAV_ITEMS } from '@/lib/navigation'
import { cn } from '@/lib/utils'

export function Sidebar() {
  // Dedupe by label (Settings/Profile share a route)
  const items = NAV_ITEMS.filter((it, i) => NAV_ITEMS.findIndex((x) => x.label === it.label) === i)
  return (
    <aside className="fixed inset-y-0 left-0 hidden w-64 flex-col border-r border-slate-100 bg-white px-4 py-6 lg:flex">
      <div className="mb-8 flex items-center gap-3 px-2">
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-500 text-white shadow-glow">
          <HeartPulse className="h-6 w-6" />
        </div>
        <div>
          <p className="text-sm font-extrabold leading-tight text-slate-800">Forever</p>
          <p className="text-xs font-medium text-brand-600">Health Tracker</p>
        </div>
      </div>

      <nav className="flex flex-1 flex-col gap-1">
        {items.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={label}
            to={to}
            end={to === '/'}
            className={({ isActive }) =>
              cn(
                'group flex items-center gap-3 rounded-2xl px-3.5 py-3 text-sm font-semibold transition',
                isActive
                  ? 'bg-brand-50 text-brand-700'
                  : 'text-slate-500 hover:bg-slate-50 hover:text-slate-700',
              )
            }
          >
            <Icon className="h-5 w-5" />
            {label}
          </NavLink>
        ))}
      </nav>

      <div className="mt-4 rounded-2xl bg-gradient-to-br from-brand-500 to-brand-600 p-4 text-white">
        <p className="text-sm font-bold">Stay consistent 💪</p>
        <p className="mt-1 text-xs text-brand-50">
          Log your health daily to unlock smarter AI insights soon.
        </p>
      </div>
    </aside>
  )
}
