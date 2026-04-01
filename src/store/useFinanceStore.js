import { create } from 'zustand'

import { mockTransactions } from '../data/mockTransactions'

export const defaultFilters = {
  search: '',
  category: 'all',
  type: 'all',
  sortBy: 'date-desc',
}

export const roleOptions = ['viewer', 'admin']

export const useFinanceStore = create((set) => ({
  role: 'viewer',
  transactions: mockTransactions,
  filters: defaultFilters,
  setRole: (role) => set({ role }),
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
