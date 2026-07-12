import { NavLink } from 'react-router-dom'
import { NAV_ITEMS } from '@/lib/navigation'
import { cn } from '@/lib/utils'

export function BottomNav() {
  const items = NAV_ITEMS.filter((i) => i.primary)
  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-100 bg-white/90 backdrop-blur-lg lg:hidden">
      <div className="mx-auto flex max-w-lg items-stretch justify-around px-2 pb-[env(safe-area-inset-bottom)]">
        {items.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={label}
            to={to}
            end={to === '/'}
            className={({ isActive }) =>
              cn(
                'flex flex-1 flex-col items-center gap-1 py-2.5 text-[11px] font-semibold transition',
                isActive ? 'text-brand-600' : 'text-slate-400',
              )
            }
          >
            {({ isActive }) => (
              <>
                <span
                  className={cn(
                    'flex h-9 w-12 items-center justify-center rounded-2xl transition',
                    isActive && 'bg-brand-50',
                  )}
                >
                  <Icon className="h-5 w-5" />
                </span>
                {label}
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  )
}
