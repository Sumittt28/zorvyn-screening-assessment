import { useEffect, useState } from 'react'

function getDraftFromTransaction(transaction) {
  if (!transaction) {
    return {
      title: '',
      date: '',
      amount: '',
      category: '',
      type: 'expense',
    }
  }

  return {
    title: transaction.title,
    date: transaction.date,
    amount: transaction.amount.toString(),
    category: transaction.category,
    type: transaction.type,
  }
}

function TransactionFormModal({
  categories,
  mode,
  transaction,
  onClose,
  onSubmit,
}) {
  const [draft, setDraft] = useState(() => getDraftFromTransaction(transaction))
  const [error, setError] = useState('')

  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [onClose])

  function updateDraftField(key, value) {
    setDraft((currentDraft) => ({
      ...currentDraft,
      [key]: value,
    }))
  }

  function handleSubmit(event) {
    event.preventDefault()

    const normalizedCategory = draft.category.trim()
    const normalizedTitle = draft.title.trim()
    const normalizedAmount = Number(draft.amount)

    if (
      !normalizedTitle ||
      !draft.date ||
      !normalizedCategory ||
      !draft.type ||
      Number.isNaN(normalizedAmount) ||
      normalizedAmount <= 0
    ) {
      setError('Enter a title, date, positive amount, category, and type.')
      return
    }

    onSubmit({
      ...draft,
      amount: normalizedAmount,
      category: normalizedCategory,
      title: normalizedTitle,
    })
    onClose()
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/45 px-4 py-8 backdrop-blur-sm">
      <div className="max-h-full w-full max-w-2xl overflow-y-auto rounded-[32px] border border-white/80 bg-white p-6 shadow-[0_28px_80px_rgba(15,23,42,0.22)] theme-dark:border-slate-700 theme-dark:bg-slate-900 sm:p-7">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-500 theme-dark:text-slate-400">
              {mode === 'edit' ? 'Edit transaction' : 'New transaction'}
            </p>
            <h4 className="mt-2 font-['Aptos_Display','Trebuchet_MS',sans-serif] text-3xl font-semibold tracking-[-0.04em] text-slate-950 theme-dark:text-slate-50">
              {mode === 'edit'
                ? 'Update the selected transaction'
                : 'Add a transaction to the ledger'}
            </h4>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex size-11 items-center justify-center rounded-full border border-slate-200 text-lg text-slate-500 transition hover:border-slate-950 hover:text-slate-950 focus-visible:ring-4 focus-visible:ring-emerald-100 theme-dark:border-slate-700 theme-dark:text-slate-400 theme-dark:hover:border-slate-500 theme-dark:hover:text-white"
            aria-label="Close transaction form"
          >
            x
          </button>
        </div>

        <form className="mt-6 space-y-5" onSubmit={handleSubmit}>
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="space-y-2">
              <span className="text-sm font-medium text-slate-700 theme-dark:text-slate-200">Title</span>
              <input
                type="text"
                value={draft.title}
                onChange={(event) => updateDraftField('title', event.target.value)}
                placeholder="Freelance workshop"
                className="h-12 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-slate-400 focus:bg-white focus-visible:ring-4 focus-visible:ring-emerald-100 theme-dark:border-slate-700 theme-dark:bg-slate-950/55 theme-dark:text-slate-100 theme-dark:placeholder:text-slate-500 theme-dark:focus:border-slate-500 theme-dark:focus:bg-slate-950"
              />
            </label>

            <label className="space-y-2">
              <span className="text-sm font-medium text-slate-700 theme-dark:text-slate-200">Date</span>
              <input
                type="date"
                value={draft.date}
                onChange={(event) => updateDraftField('date', event.target.value)}
                className="h-12 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 text-sm text-slate-700 outline-none transition focus:border-slate-400 focus:bg-white focus-visible:ring-4 focus-visible:ring-emerald-100 theme-dark:border-slate-700 theme-dark:bg-slate-950/55 theme-dark:text-slate-100 theme-dark:focus:border-slate-500 theme-dark:focus:bg-slate-950"
              />
            </label>

            <label className="space-y-2">
              <span className="text-sm font-medium text-slate-700 theme-dark:text-slate-200">Amount</span>
              <input
                type="number"
                min="0"
                step="0.01"
                value={draft.amount}
                onChange={(event) => updateDraftField('amount', event.target.value)}
                placeholder="0.00"
                className="h-12 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-slate-400 focus:bg-white focus-visible:ring-4 focus-visible:ring-emerald-100 theme-dark:border-slate-700 theme-dark:bg-slate-950/55 theme-dark:text-slate-100 theme-dark:placeholder:text-slate-500 theme-dark:focus:border-slate-500 theme-dark:focus:bg-slate-950"
              />
            </label>

            <label className="space-y-2">
              <span className="text-sm font-medium text-slate-700 theme-dark:text-slate-200">Type</span>
              <select
                value={draft.type}
                onChange={(event) => updateDraftField('type', event.target.value)}
                className="h-12 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 text-sm text-slate-700 outline-none transition focus:border-slate-400 focus:bg-white focus-visible:ring-4 focus-visible:ring-emerald-100 theme-dark:border-slate-700 theme-dark:bg-slate-950/55 theme-dark:text-slate-100 theme-dark:focus:border-slate-500 theme-dark:focus:bg-slate-950"
              >
                <option value="expense">Expense</option>
                <option value="income">Income</option>
              </select>
            </label>
          </div>

          <label className="space-y-2">
            <span className="text-sm font-medium text-slate-700 theme-dark:text-slate-200">Category</span>
            <input
              list="transaction-category-options"
              type="text"
              value={draft.category}
              onChange={(event) => updateDraftField('category', event.target.value)}
              placeholder="Salary"
              className="h-12 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-slate-400 focus:bg-white focus-visible:ring-4 focus-visible:ring-emerald-100 theme-dark:border-slate-700 theme-dark:bg-slate-950/55 theme-dark:text-slate-100 theme-dark:placeholder:text-slate-500 theme-dark:focus:border-slate-500 theme-dark:focus:bg-slate-950"
            />
            <datalist id="transaction-category-options">
              {categories.map((category) => (
                <option key={category} value={category} />
              ))}
            </datalist>
          </label>

          {error ? (
            <p className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700 theme-dark:border-rose-500/30 theme-dark:bg-rose-950/35 theme-dark:text-rose-200">
              {error}
            </p>
          ) : null}

          <div className="flex flex-col gap-3 border-t border-slate-200 pt-5 theme-dark:border-slate-700 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex h-12 items-center justify-center rounded-full border border-slate-300 px-5 text-sm font-medium text-slate-700 transition hover:border-slate-950 hover:text-slate-950 focus-visible:ring-4 focus-visible:ring-emerald-100 theme-dark:border-slate-700 theme-dark:text-slate-200 theme-dark:hover:border-slate-500 theme-dark:hover:text-white"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="inline-flex h-12 items-center justify-center rounded-full bg-slate-950 px-5 text-sm font-medium text-white transition hover:bg-slate-800 focus-visible:ring-4 focus-visible:ring-slate-200 theme-dark:bg-emerald-500 theme-dark:text-slate-950 theme-dark:hover:bg-emerald-400 theme-dark:focus-visible:ring-emerald-200/40"
            >
              {mode === 'edit' ? 'Save changes' : 'Add transaction'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default TransactionFormModal
