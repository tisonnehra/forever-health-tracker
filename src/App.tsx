import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { AppLayout } from '@/components/layout/AppLayout'
import { Dashboard } from '@/pages/Dashboard'
import { Timeline } from '@/pages/Timeline'
import { WeightTracker } from '@/pages/WeightTracker'
import { HealthReports } from '@/pages/HealthReports'
import { MedicalHistory } from '@/pages/MedicalHistory'
import { Vaccination } from '@/pages/Vaccination'
import { FoodAdvisor } from '@/pages/FoodAdvisor'
import { HealthChat } from '@/pages/HealthChat'
import { Settings } from '@/pages/Settings'
import { NotFound } from '@/pages/NotFound'

const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    children: [
      { index: true, element: <Dashboard /> },
      { path: 'timeline', element: <Timeline /> },
      { path: 'weight', element: <WeightTracker /> },
      { path: 'reports', element: <HealthReports /> },
      { path: 'medical', element: <MedicalHistory /> },
      { path: 'vaccination', element: <Vaccination /> },
      { path: 'food', element: <FoodAdvisor /> },
      { path: 'chat', element: <HealthChat /> },
      { path: 'settings', element: <Settings /> },
      { path: '*', element: <NotFound /> },
    ],
  },
])

export function App() {
  return <RouterProvider router={router} />
}
