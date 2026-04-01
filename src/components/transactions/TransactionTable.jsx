import {
  formatCurrency,
  formatDisplayDate,
  formatSignedCurrency,
} from '../../utils/finance'
import TransactionTypeBadge from './TransactionTypeBadge'

function TransactionTable({ transactions }) {
  return (
    <>
      <div className="space-y-3 md:hidden">
        {transactions.map((transaction) => (
          <article
            key={transaction.id}
            className="rounded-[24px] border border-slate-200 bg-slate-50/70 p-4 transition hover:-translate-y-0.5 hover:border-emerald-200 hover:bg-white"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-slate-950">
                  {formatDisplayDate(transaction.date)}
                </p>
                <p className="mt-1 text-sm text-slate-500">{transaction.title}</p>
              </div>
              <TransactionTypeBadge type={transaction.type} />
            </div>

            <div className="mt-4 flex items-end justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                  Category
                </p>
                <p className="mt-1 text-sm text-slate-700">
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
          </article>
        ))}
      </div>

      <div className="hidden overflow-hidden rounded-[24px] border border-slate-200 md:block">
        <div className="grid grid-cols-[1.2fr_0.85fr_0.95fr_0.8fr] gap-3 border-b border-slate-200 bg-slate-50 px-5 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
          <span>Date</span>
          <span>Amount</span>
          <span>Category</span>
          <span>Type</span>
        </div>

        <div className="divide-y divide-slate-100 bg-white">
          {transactions.map((transaction) => (
            <div
              key={transaction.id}
              className="grid grid-cols-[1.2fr_0.85fr_0.95fr_0.8fr] gap-3 px-5 py-4 transition hover:bg-slate-50/80"
            >
              <div>
                <p className="text-sm font-semibold text-slate-950">
                  {formatDisplayDate(transaction.date)}
                </p>
                <p className="mt-1 text-sm text-slate-500">{transaction.title}</p>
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
                <p className="mt-1 text-xs text-slate-400">
                  {formatCurrency(transaction.amount)}
                </p>
              </div>

              <div className="flex items-center text-sm text-slate-700">
                {transaction.category}
              </div>

              <div className="flex items-center">
                <TransactionTypeBadge type={transaction.type} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  )
}

export default TransactionTable
