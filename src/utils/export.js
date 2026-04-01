function getTimestampLabel() {
  return new Intl.DateTimeFormat('en-CA', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  })
    .format(new Date())
    .replaceAll('-', '')
}

function createExportFilename(format) {
  return `ledger-vista-transactions-${getTimestampLabel()}.${format}`
}

function triggerFileDownload(content, mimeType, filename) {
  if (typeof window === 'undefined') {
    return
  }

  const fileBlob = new Blob([content], { type: mimeType })
  const objectUrl = window.URL.createObjectURL(fileBlob)
  const downloadLink = document.createElement('a')

  downloadLink.href = objectUrl
  downloadLink.download = filename
  document.body.appendChild(downloadLink)
  downloadLink.click()
  document.body.removeChild(downloadLink)
  window.URL.revokeObjectURL(objectUrl)
}

function escapeCsvValue(value) {
  const normalizedValue = String(value).replaceAll('"', '""')

  return `"${normalizedValue}"`
}

function buildCsvContent(transactions) {
  const headerRow = ['date', 'title', 'category', 'type', 'amount']
  const dataRows = transactions.map((transaction) =>
    [
      transaction.date,
      transaction.title,
      transaction.category,
      transaction.type,
      transaction.amount.toFixed(2),
    ]
      .map(escapeCsvValue)
      .join(','),
  )

  return [headerRow.join(','), ...dataRows].join('\n')
}

export function exportTransactionsToCsv(transactions) {
  triggerFileDownload(
    buildCsvContent(transactions),
    'text/csv;charset=utf-8;',
    createExportFilename('csv'),
  )
}

export function exportTransactionsToJson(transactions) {
  triggerFileDownload(
    JSON.stringify(transactions, null, 2),
    'application/json;charset=utf-8;',
    createExportFilename('json'),
  )
}
