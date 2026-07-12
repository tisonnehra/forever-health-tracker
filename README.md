# Forever Health Tracker

A premium, mobile-first personal health companion built with React + TypeScript + Vite. Track your weight, health reports, vaccinations and medical history — all stored privately in your browser via `localStorage`. AI features are stubbed for future integration.

## Tech Stack

- **React 19 + TypeScript**
- **Vite** (build tool & dev server)
- **Tailwind CSS** (green + white premium theme, accent `#22C55E`)
- **React Router** (routing + auto sidebar/bottom-nav)
- **Lucide React** (icons)
- **Recharts** (weight progress chart)
- **Framer Motion** (animations)
- **class-variance-authority / clsx / tailwind-merge** (component variants)

## Pages

Dashboard · Timeline · Weight Tracker · Health Reports · Medical History · Vaccination Record · AI Food Advisor · AI Health Chat · Settings

Bottom navigation (mobile): Dashboard · Timeline · Reports · AI Chat · Profile — automatically becomes a sidebar on desktop.

## Getting Started

```bash
npm install      # install dependencies
npm run dev      # start dev server
npm run build    # production build
npm run preview  # preview production build
```

Then open the printed local URL.

## Folder Structure

```
src/
├─ components/
│  ├─ dashboard/     # HealthScoreCard, StatCard
│  ├─ layout/        # AppLayout, Sidebar, BottomNav, TopBar
│  └─ ui/            # Button, Card, Input, Modal, Badge, PageHeader
├─ context/          # AppContext (localStorage-backed global state)
├─ hooks/            # useLocalStorage
├─ lib/              # utils, seed data, navigation, storage keys
├─ pages/            # one file per route
├─ types/            # shared TypeScript types
├─ App.tsx           # router
├─ main.tsx          # entry (wraps AppProvider)
└─ index.css         # Tailwind + theme
```

## Notes

- All user data persists to `localStorage` under `fht:*` keys.
- No backend, auth, Supabase or health APIs — everything is local.
- AI Food Advisor and AI Health Chat contain UI + placeholders ready for future AI plug-in.
- Export/clear data available in Settings.
