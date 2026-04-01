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
  const transactions = useFinanceStore((state) => state.transactions)

  useEffect(() => {
    writeFinanceStorage({ role, transactions })
  }, [role, transactions])

  useEffect(() => {
    function handleStorage(event) {
      if (event.key !== financeStorageKey) {
        return
      }

      const persistedState = readFinanceStorage()

      hydrateState(
        persistedState || {
          role: 'viewer',
          transactions: mockTransactions,
        },
      )
    }

    window.addEventListener('storage', handleStorage)

    return () => window.removeEventListener('storage', handleStorage)
  }, [hydrateState])
}
