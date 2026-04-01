import { useFinanceStore } from '../store/useFinanceStore'
import { getDashboardMetrics } from '../utils/finance'

export function useDashboardMetrics() {
  const transactions = useFinanceStore((state) => state.transactions)

  return getDashboardMetrics(transactions)
}
