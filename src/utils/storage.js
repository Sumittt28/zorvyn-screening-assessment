export const financeStorageKey = 'ledger-vista-finance-dashboard'

function isValidRole(role) {
  return role === 'viewer' || role === 'admin'
}

function isValidTheme(theme) {
  return theme === 'light' || theme === 'dark'
}

function isValidTransaction(transaction) {
  return (
    transaction &&
    typeof transaction.id === 'string' &&
    typeof transaction.title === 'string' &&
    typeof transaction.date === 'string' &&
    typeof transaction.category === 'string' &&
    typeof transaction.type === 'string' &&
    typeof transaction.amount === 'number'
  )
}

export function readFinanceStorage() {
  if (typeof window === 'undefined') {
    return null
  }

  try {
    const storedValue = window.localStorage.getItem(financeStorageKey)

    if (!storedValue) {
      return null
    }

    const parsedValue = JSON.parse(storedValue)

    return {
      role: isValidRole(parsedValue.role) ? parsedValue.role : null,
      theme: isValidTheme(parsedValue.theme) ? parsedValue.theme : null,
      transactions: Array.isArray(parsedValue.transactions)
        ? parsedValue.transactions.filter(isValidTransaction)
        : null,
    }
  } catch {
    return null
  }
}

export function writeFinanceStorage({ role, theme, transactions }) {
  if (typeof window === 'undefined') {
    return
  }

  try {
    window.localStorage.setItem(
      financeStorageKey,
      JSON.stringify({ role, theme, transactions }),
    )
  } catch {
    // Ignore write failures and keep the dashboard usable.
  }
}
