function parseTransactionDate(dateString) {
  return new Date(`${dateString}T12:00:00`)
}

export function getTransactionMonthKey(dateString) {
  const transactionDate = parseTransactionDate(dateString)

  return `${transactionDate.getFullYear()}-${String(
    transactionDate.getMonth() + 1,
  ).padStart(2, '0')}`
}

function getMonthlyBuckets(transactions) {
  const monthlyMap = new Map()
  const sortedTransactions = [...transactions].sort(
    (left, right) =>
      parseTransactionDate(left.date) - parseTransactionDate(right.date),
  )

  sortedTransactions.forEach((transaction) => {
    const transactionDate = parseTransactionDate(transaction.date)
    const key = `${transactionDate.getFullYear()}-${transactionDate.getMonth()}`

    if (!monthlyMap.has(key)) {
      monthlyMap.set(key, {
        month: new Intl.DateTimeFormat('en-US', {
          month: 'short',
          year: '2-digit',
        }).format(transactionDate),
        longMonth: new Intl.DateTimeFormat('en-US', {
          month: 'long',
          year: 'numeric',
        }).format(transactionDate),
        income: 0,
        expenses: 0,
      })
    }

    const monthlyBucket = monthlyMap.get(key)

    if (transaction.type === 'income') {
      monthlyBucket.income += transaction.amount
    } else {
      monthlyBucket.expenses += transaction.amount
    }
  })

  return [...monthlyMap.values()]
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

export function formatCompactCurrency(amount) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    notation: 'compact',
    minimumFractionDigits: 0,
    maximumFractionDigits: 1,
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

export function getTransactionMonthOptions(transactions) {
  const monthMap = new Map()

  transactions.forEach((transaction) => {
    const transactionDate = parseTransactionDate(transaction.date)
    const monthKey = getTransactionMonthKey(transaction.date)

    if (!monthMap.has(monthKey)) {
      monthMap.set(monthKey, {
        value: monthKey,
        label: new Intl.DateTimeFormat('en-US', {
          month: 'long',
          year: 'numeric',
        }).format(transactionDate),
      })
    }
  })

  return [...monthMap.entries()]
    .sort(([leftKey], [rightKey]) => rightKey.localeCompare(leftKey))
    .map(([, option]) => option)
}

export function getFilteredTransactions(transactions, filters) {
  const searchTerm = filters.search.trim().toLowerCase()

  const filteredTransactions = transactions.filter((transaction) => {
    const matchesCategory =
      filters.category === 'all' || transaction.category === filters.category

    const matchesMonth =
      filters.month === 'all' ||
      getTransactionMonthKey(transaction.date) === filters.month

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

    return matchesCategory && matchesMonth && matchesType && matchesSearch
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

export function getBalanceTrendData(transactions) {
  let runningBalance = 0

  return getMonthlyBuckets(transactions).map((bucket) => {
    runningBalance += bucket.income - bucket.expenses

    return {
      ...bucket,
      balance: runningBalance,
      net: bucket.income - bucket.expenses,
    }
  })
}

export function getSpendingBreakdownData(transactions) {
  const totalExpense = transactions
    .filter((transaction) => transaction.type === 'expense')
    .reduce((sum, transaction) => sum + transaction.amount, 0)

  const spendingByCategory = transactions.reduce((categories, transaction) => {
    if (transaction.type !== 'expense') {
      return categories
    }

    categories.set(
      transaction.category,
      (categories.get(transaction.category) || 0) + transaction.amount,
    )

    return categories
  }, new Map())

  return [...spendingByCategory.entries()]
    .map(([category, amount]) => ({
      category,
      amount,
      share: totalExpense === 0 ? 0 : Math.round((amount / totalExpense) * 100),
    }))
    .sort((left, right) => right.amount - left.amount)
}

export function getDerivedInsights(transactions) {
  const balanceTrendData = getBalanceTrendData(transactions)
  const spendingBreakdownData = getSpendingBreakdownData(transactions)

  if (balanceTrendData.length === 0) {
    return []
  }

  const referenceMonth = balanceTrendData.at(-1)
  const previousMonth = balanceTrendData.at(-2)
  const highestSpendingCategory = spendingBreakdownData.at(0)
  const monthlyNet = referenceMonth.income - referenceMonth.expenses

  const comparisonValue = previousMonth
    ? referenceMonth.expenses <= previousMonth.expenses
      ? 'Spending eased'
      : 'Spending increased'
    : 'First month tracked'

  const comparisonNote = previousMonth
    ? `${referenceMonth.longMonth} expenses were ${formatCurrency(
        referenceMonth.expenses,
      )} versus ${formatCurrency(previousMonth.expenses)} in ${
        previousMonth.longMonth
      }.`
    : `At least two months are needed before month-over-month comparisons appear.`

  return [
    {
      label: 'Highest spending category',
      value: highestSpendingCategory
        ? highestSpendingCategory.category
        : 'No expense data',
      note: highestSpendingCategory
        ? `${formatCurrency(highestSpendingCategory.amount)} spent, accounting for ${highestSpendingCategory.share}% of recorded expenses.`
        : 'Add expense records to surface category outliers.',
      tone: 'amber',
    },
    {
      label: 'Monthly comparison',
      value: comparisonValue,
      note: comparisonNote,
      tone: 'slate',
    },
    {
      label: 'Cash flow',
      value:
        monthlyNet >= 0
          ? `${formatCurrency(monthlyNet)} net positive`
          : `${formatCurrency(Math.abs(monthlyNet))} net negative`,
      note: `${referenceMonth.longMonth} income was ${formatCurrency(
        referenceMonth.income,
      )} and expenses were ${formatCurrency(referenceMonth.expenses)}.`,
      tone: monthlyNet >= 0 ? 'emerald' : 'rose',
    },
  ]
}
