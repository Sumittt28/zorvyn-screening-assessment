const toneStyles = {
  amber:
    'border-amber-200 bg-amber-50 theme-dark:border-amber-500/30 theme-dark:bg-amber-950/30',
  slate:
    'border-slate-200 bg-slate-50 theme-dark:border-slate-700 theme-dark:bg-slate-950/50',
  emerald:
    'border-emerald-200 bg-emerald-50 theme-dark:border-emerald-500/30 theme-dark:bg-emerald-950/30',
  rose:
    'border-rose-200 bg-rose-50 theme-dark:border-rose-500/30 theme-dark:bg-rose-950/30',
}

function InsightsPanel({ insights }) {
  if (insights.length === 0) {
    return (
      <div className="grid min-h-64 place-items-center rounded-[24px] border border-dashed border-slate-300 bg-slate-50 px-6 text-center text-sm leading-6 text-slate-500 theme-dark:border-slate-700 theme-dark:bg-slate-950/45 theme-dark:text-slate-400">
        Insights will appear once enough transaction history is available.
      </div>
    )
  }

  return (
    <div className="grid gap-4 lg:grid-cols-3">
      {insights.map((insight) => (
        <article
          key={insight.label}
          className={`rounded-[26px] border px-5 py-5 ${toneStyles[insight.tone]}`}
        >
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-500 theme-dark:text-slate-400">
            {insight.label}
          </p>
          <p className="mt-4 font-['Aptos_Display','Trebuchet_MS',sans-serif] text-2xl font-semibold tracking-[-0.03em] text-slate-950 theme-dark:text-slate-50">
            {insight.value}
          </p>
          <p className="mt-3 text-sm leading-7 text-slate-600 theme-dark:text-slate-300">
            {insight.note}
          </p>
        </article>
      ))}
    </div>
  )
}

export default InsightsPanel
