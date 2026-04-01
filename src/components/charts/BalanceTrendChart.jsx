import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'

import {
  formatCompactCurrency,
  formatCurrency,
} from '../../utils/finance'

function BalanceTrendTooltip({ active, payload, label }) {
  if (!active || !payload?.length) {
    return null
  }

  const balancePoint = payload[0].payload

  return (
    <div className="rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-[0_18px_40px_rgba(15,23,42,0.12)]">
      <p className="text-sm font-semibold text-slate-950">{label}</p>
      <p className="mt-3 text-sm text-slate-600">
        Balance: <span className="font-semibold">{formatCurrency(balancePoint.balance)}</span>
      </p>
      <p className="mt-1 text-sm text-slate-600">
        Net flow: <span className="font-semibold">{formatCurrency(balancePoint.net)}</span>
      </p>
    </div>
  )
}

function BalanceTrendChart({ data }) {
  if (data.length === 0) {
    return (
      <div className="grid min-h-80 place-items-center rounded-[24px] border border-dashed border-slate-300 bg-slate-50 px-6 text-center text-sm leading-6 text-slate-500">
        Balance trend data will appear once transactions are available.
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <div className="h-80 w-full">
        <ResponsiveContainer>
          <AreaChart data={data} margin={{ top: 12, right: 8, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="balanceTrendFill" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor="#0f766e" stopOpacity={0.35} />
                <stop offset="100%" stopColor="#0f766e" stopOpacity={0.02} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke="#e2e8f0" strokeDasharray="4 4" vertical={false} />
            <XAxis
              axisLine={false}
              dataKey="month"
              tickLine={false}
              tick={{ fill: '#64748b', fontSize: 12 }}
            />
            <YAxis
              axisLine={false}
              tickFormatter={formatCompactCurrency}
              tickLine={false}
              tick={{ fill: '#64748b', fontSize: 12 }}
            />
            <Tooltip content={<BalanceTrendTooltip />} cursor={{ stroke: '#94a3b8', strokeDasharray: '4 4' }} />
            <Area
              dataKey="balance"
              fill="url(#balanceTrendFill)"
              stroke="#0f766e"
              strokeWidth={3}
              type="monotone"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="grid gap-3 rounded-[24px] border border-slate-200 bg-slate-50 p-4 md:grid-cols-3">
        {data.map((point) => (
          <div
            key={point.month}
            className="rounded-[20px] border border-white bg-white px-4 py-3"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
              {point.month}
            </p>
            <p className="mt-2 text-lg font-semibold text-slate-950">
              {formatCurrency(point.balance)}
            </p>
            <p className="mt-1 text-sm text-slate-500">
              Net {formatCurrency(point.net)}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default BalanceTrendChart
