import SummaryCard from './SummaryCard'

function OverviewSummary({
  balance,
  income,
  expenses,
  referenceMonthLabel,
  transactionCount,
  activeCategories,
}) {
  const cards = [
    {
      label: 'Total Balance',
      value: balance,
      tone: 'balance',
      note: `Net position across ${transactionCount} recorded transactions.`,
    },
    {
      label: 'Income',
      value: income,
      tone: 'income',
      note: `${referenceMonthLabel} cash inflow.`,
    },
    {
      label: 'Expenses',
      value: expenses,
      tone: 'expense',
      note: `${referenceMonthLabel} cash outflow.`,
    },
  ]

  return (
    <div className="space-y-5">
      <div className="grid gap-4 md:grid-cols-3">
        {cards.map((card) => (
          <SummaryCard key={card.label} {...card} />
        ))}
      </div>

      <div className="grid gap-4 rounded-[26px] border border-slate-200 bg-slate-50 p-4 theme-dark:border-slate-700 theme-dark:bg-slate-950/65 md:grid-cols-3">
        <div className="rounded-[22px] border border-white bg-white px-4 py-4 theme-dark:border-slate-700 theme-dark:bg-slate-900">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500 theme-dark:text-slate-400">
            Focus month
          </p>
          <p className="mt-2 text-lg font-semibold text-slate-950 theme-dark:text-slate-50">
            {referenceMonthLabel}
          </p>
        </div>
        <div className="rounded-[22px] border border-white bg-white px-4 py-4 theme-dark:border-slate-700 theme-dark:bg-slate-900">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500 theme-dark:text-slate-400">
            Transactions tracked
          </p>
          <p className="mt-2 text-lg font-semibold text-slate-950 theme-dark:text-slate-50">
            {transactionCount}
          </p>
        </div>
        <div className="rounded-[22px] border border-white bg-white px-4 py-4 theme-dark:border-slate-700 theme-dark:bg-slate-900">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500 theme-dark:text-slate-400">
            Active categories
          </p>
          <p className="mt-2 text-lg font-semibold text-slate-950 theme-dark:text-slate-50">
            {activeCategories}
          </p>
        </div>
      </div>
    </div>
  )
}

export default OverviewSummary
