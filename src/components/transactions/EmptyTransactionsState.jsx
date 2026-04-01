function EmptyTransactionsState({
  title,
  description,
  actionLabel,
  onAction,
}) {
  return (
    <div className="grid min-h-72 place-items-center rounded-[24px] border border-dashed border-slate-300 bg-slate-50 px-6 py-10 text-center theme-dark:border-slate-700 theme-dark:bg-slate-950/45">
      <div className="max-w-md space-y-4">
        <h4 className="font-['Aptos_Display','Trebuchet_MS',sans-serif] text-2xl font-semibold tracking-[-0.03em] text-slate-950 theme-dark:text-slate-50">
          {title}
        </h4>
        <p className="text-sm leading-7 text-slate-500 theme-dark:text-slate-400">
          {description}
        </p>
        {actionLabel ? (
          <button
            type="button"
            onClick={onAction}
            className="rounded-full border border-slate-300 bg-white px-5 py-2.5 text-sm font-medium text-slate-700 transition hover:border-slate-950 hover:text-slate-950 focus-visible:ring-4 focus-visible:ring-emerald-100 theme-dark:border-slate-700 theme-dark:bg-slate-900 theme-dark:text-slate-200 theme-dark:hover:border-slate-500 theme-dark:hover:text-white"
          >
            {actionLabel}
          </button>
        ) : null}
      </div>
    </div>
  )
}

export default EmptyTransactionsState
