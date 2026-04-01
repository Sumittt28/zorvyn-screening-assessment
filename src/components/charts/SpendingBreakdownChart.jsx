import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts'

import { formatCurrency } from '../../utils/finance'
import { useFinanceStore } from '../../store/useFinanceStore'

const segmentColors = [
  '#0f766e',
  '#d97706',
  '#2563eb',
  '#be185d',
  '#7c3aed',
  '#0f172a',
  '#16a34a',
  '#ea580c',
]

function SpendingTooltip({ active, isDark, payload }) {
  if (!active || !payload?.length) {
    return null
  }

  const point = payload[0].payload

  return (
    <div
      className={`rounded-2xl border px-4 py-3 shadow-[0_18px_40px_rgba(15,23,42,0.12)] ${
        isDark
          ? 'border-slate-700 bg-slate-950 text-slate-100'
          : 'border-slate-200 bg-white text-slate-950'
      }`}
    >
      <p className="text-sm font-semibold">{point.category}</p>
      <p className={`mt-2 text-sm ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
        Amount:{' '}
        <span className="font-semibold">{formatCurrency(point.amount)}</span>
      </p>
      <p className={`mt-1 text-sm ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
        Share: <span className="font-semibold">{point.share}%</span>
      </p>
    </div>
  )
}

function SpendingBreakdownChart({ data }) {
  const theme = useFinanceStore((state) => state.theme)
  const isDark = theme === 'dark'

  if (data.length === 0) {
    return (
      <div className="grid min-h-80 place-items-center rounded-[24px] border border-dashed border-slate-300 bg-slate-50 px-6 text-center text-sm leading-6 text-slate-500 theme-dark:border-slate-700 theme-dark:bg-slate-950/45 theme-dark:text-slate-400">
        Spending categories will populate once expenses are recorded.
      </div>
    )
  }

  return (
    <div className="grid gap-6 xl:grid-cols-[minmax(240px,0.9fr)_minmax(0,1fr)] xl:items-center">
      <div className="h-80 w-full">
        <ResponsiveContainer>
          <PieChart>
            <Pie
              cx="50%"
              cy="50%"
              data={data}
              dataKey="amount"
              innerRadius={78}
              outerRadius={110}
              paddingAngle={3}
              stroke="none"
            >
              {data.map((entry, index) => (
                <Cell
                  key={entry.category}
                  fill={segmentColors[index % segmentColors.length]}
                />
              ))}
            </Pie>
            <Tooltip content={<SpendingTooltip isDark={isDark} />} />
          </PieChart>
        </ResponsiveContainer>
      </div>

      <div className="space-y-3">
        {data.map((entry, index) => (
          <div
            key={entry.category}
            className="flex items-center justify-between gap-4 rounded-[22px] border border-slate-200 bg-slate-50 px-4 py-4 theme-dark:border-slate-700 theme-dark:bg-slate-950/55"
          >
            <div className="flex items-center gap-3">
              <span
                className="size-3 rounded-full"
                style={{
                  backgroundColor: segmentColors[index % segmentColors.length],
                }}
              />
              <div>
                <p className="text-sm font-semibold text-slate-950 theme-dark:text-slate-50">
                  {entry.category}
                </p>
                <p className="text-sm text-slate-500 theme-dark:text-slate-400">
                  {entry.share}% of spend
                </p>
              </div>
            </div>

            <p className="text-sm font-semibold text-slate-700 theme-dark:text-slate-200">
              {formatCurrency(entry.amount)}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default SpendingBreakdownChart
