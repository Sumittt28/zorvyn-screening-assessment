function EmptyTransactionsState({
  title,
  description,
  actionLabel,
  onAction,
}) {
  return (
    <div className="grid min-h-72 place-items-center rounded-[24px] border border-dashed border-slate-300 bg-slate-50 px-6 py-10 text-center">
      <div className="max-w-md space-y-4">
        <h4 className="font-['Aptos_Display','Trebuchet_MS',sans-serif] text-2xl font-semibold tracking-[-0.03em] text-slate-950">
          {title}
        </h4>
        <p className="text-sm leading-7 text-slate-500">{description}</p>
        {actionLabel ? (
          <button
            type="button"
            onClick={onAction}
            className="rounded-full border border-slate-300 bg-white px-5 py-2.5 text-sm font-medium text-slate-700 transition hover:border-slate-950 hover:text-slate-950"
          >
            {actionLabel}
          </button>
        ) : null}
      </div>
    </div>
  )
}

export default EmptyTransactionsState
