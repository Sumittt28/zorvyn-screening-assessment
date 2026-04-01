function actionClassName() {
  return 'inline-flex h-11 items-center justify-center rounded-full border border-slate-300 px-4 text-sm font-medium text-slate-700 transition hover:border-slate-950 hover:text-slate-950 focus-visible:ring-4 focus-visible:ring-emerald-100 disabled:cursor-not-allowed disabled:border-slate-200 disabled:text-slate-300'
}

function TransactionExportActions({
  disabled,
  onExportCsv,
  onExportJson,
  resultCount,
}) {
  return (
    <div className="flex flex-col gap-3 sm:items-end">
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={onExportCsv}
          disabled={disabled}
          className={actionClassName()}
        >
          Export CSV
        </button>
        <button
          type="button"
          onClick={onExportJson}
          disabled={disabled}
          className={actionClassName()}
        >
          Export JSON
        </button>
      </div>

      <p className="text-sm text-slate-500">
        Downloading {resultCount} visible transaction
        {resultCount === 1 ? '' : 's'}.
      </p>
    </div>
  )
}

export default TransactionExportActions
