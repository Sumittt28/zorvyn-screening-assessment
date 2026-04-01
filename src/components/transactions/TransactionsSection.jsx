import { useFinanceStore } from '../../store/useFinanceStore'
import { useTransactionsView } from '../../hooks/useTransactionsView'
import EmptyTransactionsState from './EmptyTransactionsState'
import TransactionFilters from './TransactionFilters'
import TransactionTable from './TransactionTable'

function TransactionsSection() {
  const { filters, categories, totalTransactions, transactions } =
    useTransactionsView()
  const setFilter = useFinanceStore((state) => state.setFilter)
  const resetFilters = useFinanceStore((state) => state.resetFilters)

  if (totalTransactions === 0) {
    return (
      <EmptyTransactionsState
        title="No transactions yet"
        description="The dashboard is connected, but there is no transaction data to render. Add entries once admin actions are available."
      />
    )
  }

  return (
    <div className="space-y-5">
      <TransactionFilters
        categories={categories}
        filters={filters}
        resultCount={transactions.length}
        totalTransactions={totalTransactions}
        onFilterChange={setFilter}
        onResetFilters={resetFilters}
      />

      {transactions.length === 0 ? (
        <EmptyTransactionsState
          title="No matching transactions"
          description="Try adjusting your search, category, or type filters to bring records back into view."
          actionLabel="Clear filters"
          onAction={resetFilters}
        />
      ) : (
        <TransactionTable transactions={transactions} />
      )}
    </div>
  )
}

export default TransactionsSection
