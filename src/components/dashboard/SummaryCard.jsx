import { formatCurrency } from '../../utils/finance'

const cardStyles = {
  balance:
    'border-slate-900 bg-slate-950 text-white shadow-[0_18px_50px_rgba(15,23,42,0.18)] theme-dark:border-teal-500/30 theme-dark:bg-gradient-to-br theme-dark:from-teal-900/70 theme-dark:to-slate-950',
  income:
    'border-emerald-200 bg-emerald-50 text-emerald-950 theme-dark:border-emerald-500/30 theme-dark:bg-emerald-950/40 theme-dark:text-emerald-100',
  expense:
    'border-amber-200 bg-amber-50 text-amber-950 theme-dark:border-amber-500/30 theme-dark:bg-amber-950/35 theme-dark:text-amber-100',
}

const accentStyles = {
  balance: 'text-slate-300',
  income: 'text-emerald-700 theme-dark:text-emerald-200',
  expense: 'text-amber-700 theme-dark:text-amber-200',
}

function SummaryCard({ label, value, tone, note }) {
  return (
    <article
      className={`rounded-[26px] border px-5 py-5 transition hover:-translate-y-0.5 ${cardStyles[tone]}`}
    >
      <p
        className={`text-sm font-medium ${
          tone === 'balance'
            ? 'text-slate-300'
            : 'text-slate-500 theme-dark:text-slate-300'
        }`}
      >
        {label}
      </p>
      <p className="mt-5 text-3xl font-semibold tracking-[-0.04em]">
        {formatCurrency(value)}
      </p>
      <p className={`mt-3 text-sm leading-6 ${accentStyles[tone]}`}>{note}</p>
    </article>
  )
}

export default SummaryCard
