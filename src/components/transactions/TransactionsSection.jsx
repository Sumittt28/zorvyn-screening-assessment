import { useState } from 'react'

import { useFinanceStore } from '../../store/useFinanceStore'
import { useTransactionsView } from '../../hooks/useTransactionsView'
import { exportTransactionsToCsv, exportTransactionsToJson } from '../../utils/export'
import EmptyTransactionsState from './EmptyTransactionsState'
import TransactionExportActions from './TransactionExportActions'
import TransactionFilters from './TransactionFilters'
import TransactionFormModal from './TransactionFormModal'
import TransactionTable from './TransactionTable'

function TransactionsSection() {
  const [editingTransaction, setEditingTransaction] = useState(null)
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false)
  const { filters, categories, months, totalTransactions, transactions } =
    useTransactionsView()
  const addTransaction = useFinanceStore((state) => state.addTransaction)
  const role = useFinanceStore((state) => state.role)
  const setFilter = useFinanceStore((state) => state.setFilter)
  const resetFilters = useFinanceStore((state) => state.resetFilters)
  const updateTransaction = useFinanceStore((state) => state.updateTransaction)
  const isAdmin = role === 'admin'

  function closeModal() {
    setEditingTransaction(null)
    setIsCreateModalOpen(false)
  }

  function handleCreateTransaction(transaction) {
    addTransaction(transaction)
  }

  function handleUpdateTransaction(updatedTransaction) {
    updateTransaction(editingTransaction.id, updatedTransaction)
  }

  function handleExportCsv() {
    exportTransactionsToCsv(transactions)
  }

  function handleExportJson() {
    exportTransactionsToJson(transactions)
  }

  if (totalTransactions === 0) {
    return (
      <>
        <EmptyTransactionsState
          title="No transactions yet"
          description="The dashboard is connected, but there is no transaction data to render. Add entries once admin actions are available."
          actionLabel={isAdmin ? 'Add first transaction' : undefined}
          onAction={isAdmin ? () => setIsCreateModalOpen(true) : undefined}
        />
        {isCreateModalOpen ? (
          <TransactionFormModal
            categories={categories}
            mode="create"
            onClose={closeModal}
            onSubmit={handleCreateTransaction}
          />
        ) : null}
      </>
    )
  }

  return (
    <>
      <div className="space-y-5">
        <div className="flex flex-col gap-4 rounded-[24px] border border-slate-200 bg-slate-50 px-4 py-4 theme-dark:border-slate-700 theme-dark:bg-slate-950/55 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-500 theme-dark:text-slate-400">
              Access mode
            </p>
            <p className="mt-2 text-sm leading-6 text-slate-600 theme-dark:text-slate-300">
              {isAdmin
                ? 'Admin mode is active. You can add new transactions and update existing entries.'
                : 'Viewer mode is active. Transactions are read-only until the role is switched to Admin.'}
            </p>
          </div>

          {isAdmin ? (
            <div className="flex flex-wrap gap-3">
              <button
              type="button"
              onClick={() => setIsCreateModalOpen(true)}
              className="inline-flex h-12 items-center justify-center rounded-full bg-slate-950 px-5 text-sm font-medium text-white transition hover:bg-slate-800 focus-visible:ring-4 focus-visible:ring-slate-200 theme-dark:bg-emerald-500 theme-dark:text-slate-950 theme-dark:hover:bg-emerald-400 theme-dark:focus-visible:ring-emerald-200/40"
            >
              Add transaction
            </button>
            </div>
          ) : null}
        </div>

        <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_auto] xl:items-end">
          <TransactionFilters
            categories={categories}
            filters={filters}
            months={months}
            resultCount={transactions.length}
            totalTransactions={totalTransactions}
            onFilterChange={setFilter}
            onResetFilters={resetFilters}
          />

          <TransactionExportActions
            disabled={transactions.length === 0}
            onExportCsv={handleExportCsv}
            onExportJson={handleExportJson}
            resultCount={transactions.length}
          />
        </div>

        {transactions.length === 0 ? (
          <EmptyTransactionsState
            title="No matching transactions"
            description="Try adjusting your search, category, or type filters to bring records back into view."
            actionLabel="Clear filters"
            onAction={resetFilters}
          />
        ) : (
          <TransactionTable
            onEditTransaction={setEditingTransaction}
            role={role}
            transactions={transactions}
          />
        )}
      </div>

      {isCreateModalOpen ? (
        <TransactionFormModal
          categories={categories}
          key="create-transaction"
          mode="create"
          onClose={closeModal}
          onSubmit={handleCreateTransaction}
        />
      ) : null}

      {editingTransaction ? (
        <TransactionFormModal
          categories={categories}
          key={editingTransaction.id}
          mode="edit"
          onClose={closeModal}
          onSubmit={handleUpdateTransaction}
          transaction={editingTransaction}
        />
      ) : null}
    </>
  )
}

export default TransactionsSection
