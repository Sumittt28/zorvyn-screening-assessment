const typeStyles = {
  income: 'border-emerald-200 bg-emerald-50 text-emerald-700',
  expense: 'border-amber-200 bg-amber-50 text-amber-700',
}

function TransactionTypeBadge({ type }) {
  return (
    <span
      className={`inline-flex rounded-full border px-3 py-1 text-xs font-semibold capitalize tracking-[0.16em] ${typeStyles[type]}`}
    >
      {type}
    </span>
  )
}

export default TransactionTypeBadge
