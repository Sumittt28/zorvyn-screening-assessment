import { useFinanceStore } from '../store/useFinanceStore'
import {
  getFilteredTransactions,
  getTransactionCategories,
} from '../utils/finance'

export function useTransactionsView() {
  const transactions = useFinanceStore((state) => state.transactions)
  const filters = useFinanceStore((state) => state.filters)

  return {
    filters,
    totalTransactions: transactions.length,
    categories: getTransactionCategories(transactions),
    transactions: getFilteredTransactions(transactions, filters),
  }
}
