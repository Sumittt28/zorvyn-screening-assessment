import { useEffect } from 'react'

import { mockTransactions } from '../data/mockTransactions'
import { useFinanceStore } from '../store/useFinanceStore'
import {
  financeStorageKey,
  readFinanceStorage,
  writeFinanceStorage,
} from '../utils/storage'

export function useFinancePersistence() {
  const hydrateState = useFinanceStore((state) => state.hydrateState)
  const role = useFinanceStore((state) => state.role)
  const theme = useFinanceStore((state) => state.theme)
  const transactions = useFinanceStore((state) => state.transactions)

  useEffect(() => {
    writeFinanceStorage({ role, theme, transactions })
  }, [role, theme, transactions])

  useEffect(() => {
    document.documentElement.classList.toggle('theme-dark', theme === 'dark')
  }, [theme])

  useEffect(() => {
    function handleStorage(event) {
      if (event.key !== financeStorageKey) {
        return
      }

      const persistedState = readFinanceStorage()

      hydrateState(
        persistedState || {
          role: 'viewer',
          theme: 'light',
          transactions: mockTransactions,
        },
      )
    }

    window.addEventListener('storage', handleStorage)

    return () => window.removeEventListener('storage', handleStorage)
  }, [hydrateState])
}
