import {
  formatCurrency,
  formatDisplayDate,
  formatSignedCurrency,
} from '../../utils/finance'
import TransactionTypeBadge from './TransactionTypeBadge'

function TransactionTable({ onEditTransaction, role, transactions }) {
  const isAdmin = role === 'admin'
  const columnClassName = isAdmin
    ? 'grid grid-cols-[1.1fr_0.85fr_0.95fr_0.8fr_0.65fr] gap-3'
    : 'grid grid-cols-[1.2fr_0.85fr_0.95fr_0.8fr] gap-3'

  return (
    <>
      <div className="space-y-3 md:hidden">
        {transactions.map((transaction) => (
          <article
            key={transaction.id}
            className="rounded-[24px] border border-slate-200 bg-slate-50/70 p-4 transition hover:-translate-y-0.5 hover:border-emerald-200 hover:bg-white theme-dark:border-slate-700 theme-dark:bg-slate-950/55 theme-dark:hover:border-emerald-500/30 theme-dark:hover:bg-slate-900"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-slate-950 theme-dark:text-slate-50">
                  {formatDisplayDate(transaction.date)}
                </p>
                <p className="mt-1 text-sm text-slate-500 theme-dark:text-slate-400">
                  {transaction.title}
                </p>
              </div>
              <TransactionTypeBadge type={transaction.type} />
            </div>

            <div className="mt-4 flex items-end justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500 theme-dark:text-slate-400">
                  Category
                </p>
                <p className="mt-1 text-sm text-slate-700 theme-dark:text-slate-200">
                  {transaction.category}
                </p>
              </div>
              <p
                className={`text-lg font-semibold ${
                  transaction.type === 'income'
                    ? 'text-emerald-700'
                    : 'text-amber-700'
                }`}
              >
                {formatSignedCurrency(transaction.amount, transaction.type)}
              </p>
            </div>

            {isAdmin ? (
              <button
                type="button"
                onClick={() => onEditTransaction(transaction)}
                className="mt-4 inline-flex h-10 items-center justify-center rounded-full border border-slate-300 px-4 text-sm font-medium text-slate-700 transition hover:border-slate-950 hover:text-slate-950 focus-visible:ring-4 focus-visible:ring-emerald-100 theme-dark:border-slate-700 theme-dark:text-slate-200 theme-dark:hover:border-slate-500 theme-dark:hover:text-white"
              >
                Edit
              </button>
            ) : null}
          </article>
        ))}
      </div>

      <div className="hidden overflow-hidden rounded-[24px] border border-slate-200 theme-dark:border-slate-700 md:block">
        <div
          className={`${columnClassName} border-b border-slate-200 bg-slate-50 px-5 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-slate-500 theme-dark:border-slate-700 theme-dark:bg-slate-950/55 theme-dark:text-slate-400`}
        >
          <span>Date</span>
          <span>Amount</span>
          <span>Category</span>
          <span>Type</span>
          {isAdmin ? <span>Actions</span> : null}
        </div>

        <div className="divide-y divide-slate-100 bg-white theme-dark:divide-slate-800 theme-dark:bg-slate-900/60">
          {transactions.map((transaction) => (
            <div
              key={transaction.id}
              className={`${columnClassName} px-5 py-4 transition hover:bg-slate-50/80 theme-dark:hover:bg-slate-900`}
            >
              <div>
                <p className="text-sm font-semibold text-slate-950 theme-dark:text-slate-50">
                  {formatDisplayDate(transaction.date)}
                </p>
                <p className="mt-1 text-sm text-slate-500 theme-dark:text-slate-400">
                  {transaction.title}
                </p>
              </div>

              <div>
                <p
                  className={`text-sm font-semibold ${
                    transaction.type === 'income'
                      ? 'text-emerald-700'
                      : 'text-amber-700'
                  }`}
                >
                  {formatSignedCurrency(transaction.amount, transaction.type)}
                </p>
                <p className="mt-1 text-xs text-slate-400 theme-dark:text-slate-500">
                  {formatCurrency(transaction.amount)}
                </p>
              </div>

              <div className="flex items-center text-sm text-slate-700 theme-dark:text-slate-200">
                {transaction.category}
              </div>

              <div className="flex items-center">
                <TransactionTypeBadge type={transaction.type} />
              </div>

              {isAdmin ? (
                <div className="flex items-center">
                  <button
                    type="button"
                    onClick={() => onEditTransaction(transaction)}
                    className="inline-flex h-10 items-center justify-center rounded-full border border-slate-300 px-4 text-sm font-medium text-slate-700 transition hover:border-slate-950 hover:text-slate-950 focus-visible:ring-4 focus-visible:ring-emerald-100 theme-dark:border-slate-700 theme-dark:text-slate-200 theme-dark:hover:border-slate-500 theme-dark:hover:text-white"
                  >
                    Edit
                  </button>
                </div>
              ) : null}
            </div>
          ))}
        </div>
      </div>
    </>
  )
}

export default TransactionTable
