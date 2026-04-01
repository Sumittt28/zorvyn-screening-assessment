import { useFinanceStore } from '../store/useFinanceStore'
import {
  getBalanceTrendData,
  getDerivedInsights,
  getSpendingBreakdownData,
} from '../utils/finance'

export function useAnalyticsMetrics() {
  const transactions = useFinanceStore((state) => state.transactions)

  return {
    balanceTrendData: getBalanceTrendData(transactions),
    spendingBreakdownData: getSpendingBreakdownData(transactions),
    insights: getDerivedInsights(transactions),
  }
}
