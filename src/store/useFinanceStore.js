import { create } from 'zustand'

import { mockTransactions } from '../data/mockTransactions'
import { readFinanceStorage } from '../utils/storage'

export const defaultFilters = {
  search: '',
  category: 'all',
  month: 'all',
  type: 'all',
  sortBy: 'date-desc',
}

export const roleOptions = ['viewer', 'admin']
export const themeOptions = ['light', 'dark']

const persistedFinanceState = readFinanceStorage()
const initialRole = persistedFinanceState?.role || 'viewer'
const initialTheme = persistedFinanceState?.theme || 'light'
const initialTransactions =
  Array.isArray(persistedFinanceState?.transactions)
    ? persistedFinanceState.transactions
    : mockTransactions

export const useFinanceStore = create((set) => ({
  role: initialRole,
  theme: initialTheme,
  transactions: initialTransactions,
  filters: defaultFilters,
  hydrateState: (persistedState) =>
    set((state) => ({
      role: persistedState.role || state.role,
      theme: persistedState.theme || state.theme,
      transactions: Array.isArray(persistedState.transactions)
        ? persistedState.transactions
        : state.transactions,
    })),
  setRole: (role) => set({ role }),
  setTheme: (theme) => set({ theme }),
  setFilter: (key, value) =>
    set((state) => ({
      filters: {
        ...state.filters,
        [key]: value,
      },
    })),
  resetFilters: () => set({ filters: defaultFilters }),
  addTransaction: (transaction) =>
    set((state) => ({
      transactions: [
        {
          id: crypto.randomUUID(),
          ...transaction,
          amount: Number(transaction.amount),
        },
        ...state.transactions,
      ],
    })),
  updateTransaction: (transactionId, updates) =>
    set((state) => ({
      transactions: state.transactions.map((transaction) =>
        transaction.id === transactionId
          ? {
              ...transaction,
              ...updates,
              amount:
                updates.amount === undefined
                  ? transaction.amount
                  : Number(updates.amount),
            }
          : transaction,
      ),
    })),
}))
