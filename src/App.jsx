import AppShell from './layouts/AppShell'
import { useFinancePersistence } from './hooks/useFinancePersistence'
import DashboardPage from './pages/DashboardPage'

function App() {
  useFinancePersistence()

  return (
    <AppShell>
      <DashboardPage />
    </AppShell>
  )
}

export default App
