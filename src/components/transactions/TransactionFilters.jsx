import { defaultFilters } from '../../store/useFinanceStore'
import { transactionSortOptions } from '../../utils/finance'

function filterFieldClassName() {
  return 'h-12 rounded-2xl border border-slate-200 bg-slate-50 px-4 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-slate-400 focus:bg-white focus-visible:ring-4 focus-visible:ring-emerald-100 theme-dark:border-slate-700 theme-dark:bg-slate-950/55 theme-dark:text-slate-100 theme-dark:placeholder:text-slate-500 theme-dark:focus:border-slate-500 theme-dark:focus:bg-slate-900'
}

function TransactionFilters({
  categories,
  filters,
  months,
  resultCount,
  totalTransactions,
  onFilterChange,
  onResetFilters,
}) {
  const hasActiveFilters =
    filters.search !== defaultFilters.search ||
    filters.category !== defaultFilters.category ||
    filters.month !== defaultFilters.month ||
    filters.type !== defaultFilters.type ||
    filters.sortBy !== defaultFilters.sortBy

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-500 theme-dark:text-slate-400">
            Transaction explorer
          </p>
          <p className="mt-2 text-sm text-slate-600 theme-dark:text-slate-300">
            Showing {resultCount} of {totalTransactions} transactions
          </p>
        </div>

        <button
          type="button"
          onClick={onResetFilters}
          disabled={!hasActiveFilters}
          className="inline-flex h-11 items-center justify-center rounded-full border border-slate-300 px-5 text-sm font-medium text-slate-700 transition hover:border-slate-950 hover:text-slate-950 focus-visible:ring-4 focus-visible:ring-emerald-100 disabled:cursor-not-allowed disabled:border-slate-200 disabled:text-slate-300 theme-dark:border-slate-700 theme-dark:text-slate-200 theme-dark:hover:border-slate-500 theme-dark:hover:text-white theme-dark:disabled:border-slate-800 theme-dark:disabled:text-slate-600"
        >
          Reset filters
        </button>
      </div>

      <div className="grid gap-3 lg:grid-cols-[minmax(0,1.1fr)_repeat(4,minmax(0,180px))]">
        <input
          type="search"
          value={filters.search}
          onChange={(event) => onFilterChange('search', event.target.value)}
          placeholder="Search title, category, type, amount..."
          className={filterFieldClassName()}
        />

        <select
          value={filters.category}
          onChange={(event) => onFilterChange('category', event.target.value)}
          className={filterFieldClassName()}
        >
          <option value="all">All categories</option>
          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>

        <select
          value={filters.month}
          onChange={(event) => onFilterChange('month', event.target.value)}
          className={filterFieldClassName()}
        >
          <option value="all">All months</option>
          {months.map((month) => (
            <option key={month.value} value={month.value}>
              {month.label}
            </option>
          ))}
        </select>

        <select
          value={filters.type}
          onChange={(event) => onFilterChange('type', event.target.value)}
          className={filterFieldClassName()}
        >
          <option value="all">All types</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>

        <select
          value={filters.sortBy}
          onChange={(event) => onFilterChange('sortBy', event.target.value)}
          className={filterFieldClassName()}
        >
          {transactionSortOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  )
}

export default TransactionFilters
