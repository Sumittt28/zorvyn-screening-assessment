function parseTransactionDate(dateString) {
  return new Date(`${dateString}T12:00:00`)
}

function getReferenceDate(transactions) {
  return [...transactions]
    .sort(
      (left, right) =>
        parseTransactionDate(right.date) - parseTransactionDate(left.date),
    )
    .at(0)
}

function isSameMonth(dateString, referenceDate) {
  const transactionDate = parseTransactionDate(dateString)

  return (
    transactionDate.getFullYear() === referenceDate.getFullYear() &&
    transactionDate.getMonth() === referenceDate.getMonth()
  )
}

export function formatCurrency(amount) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount)
}

export function formatSignedCurrency(amount, type) {
  const prefix = type === 'income' ? '+' : '-'

  return `${prefix}${formatCurrency(amount)}`
}

export function formatDisplayDate(dateString) {
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(parseTransactionDate(dateString))
}

export function getDashboardMetrics(transactions) {
  if (transactions.length === 0) {
    return {
      balance: 0,
      income: 0,
      expenses: 0,
      referenceMonthLabel: 'No activity',
      transactionCount: 0,
      activeCategories: 0,
    }
  }

  const referenceTransaction = getReferenceDate(transactions)
  const referenceDate = parseTransactionDate(referenceTransaction.date)

  const totals = transactions.reduce(
    (summary, transaction) => {
      if (transaction.type === 'income') {
        summary.balance += transaction.amount
      } else {
        summary.balance -= transaction.amount
      }

      if (isSameMonth(transaction.date, referenceDate)) {
        if (transaction.type === 'income') {
          summary.income += transaction.amount
        } else {
          summary.expenses += transaction.amount
        }
      }

      return summary
    },
    {
      balance: 0,
      income: 0,
      expenses: 0,
    },
  )

  return {
    ...totals,
    referenceMonthLabel: new Intl.DateTimeFormat('en-US', {
      month: 'long',
      year: 'numeric',
    }).format(referenceDate),
    transactionCount: transactions.length,
    activeCategories: new Set(
      transactions.map((transaction) => transaction.category),
    ).size,
  }
}

export const transactionSortOptions = [
  { value: 'date-desc', label: 'Newest first' },
  { value: 'date-asc', label: 'Oldest first' },
  { value: 'amount-desc', label: 'Highest amount' },
  { value: 'amount-asc', label: 'Lowest amount' },
  { value: 'category-asc', label: 'Category A-Z' },
]

export function getTransactionCategories(transactions) {
  return [...new Set(transactions.map((transaction) => transaction.category))].sort()
}

export function getFilteredTransactions(transactions, filters) {
  const searchTerm = filters.search.trim().toLowerCase()

  const filteredTransactions = transactions.filter((transaction) => {
    const matchesCategory =
      filters.category === 'all' || transaction.category === filters.category

    const matchesType =
      filters.type === 'all' || transaction.type === filters.type

    const matchesSearch =
      searchTerm.length === 0 ||
      [
        transaction.title,
        transaction.category,
        transaction.type,
        transaction.amount.toString(),
        formatDisplayDate(transaction.date),
      ]
        .join(' ')
        .toLowerCase()
        .includes(searchTerm)

    return matchesCategory && matchesType && matchesSearch
  })

  return filteredTransactions.sort((left, right) => {
    switch (filters.sortBy) {
      case 'date-asc':
        return parseTransactionDate(left.date) - parseTransactionDate(right.date)
      case 'amount-desc':
        return right.amount - left.amount
      case 'amount-asc':
        return left.amount - right.amount
      case 'category-asc':
        return left.category.localeCompare(right.category)
      case 'date-desc':
      default:
        return parseTransactionDate(right.date) - parseTransactionDate(left.date)
    }
  })
}
