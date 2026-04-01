import { lazy, Suspense } from 'react'

import ChartPanelFallback from '../components/charts/ChartPanelFallback'
import InsightsPanel from '../components/dashboard/InsightsPanel'
import OverviewSummary from '../components/dashboard/OverviewSummary'
import SectionCard from '../components/shared/SectionCard'
import TransactionsSection from '../components/transactions/TransactionsSection'
import { useAnalyticsMetrics } from '../hooks/useAnalyticsMetrics'
import { useDashboardMetrics } from '../hooks/useDashboardMetrics'

const BalanceTrendChart = lazy(
  () => import('../components/charts/BalanceTrendChart'),
)
const SpendingBreakdownChart = lazy(
  () => import('../components/charts/SpendingBreakdownChart'),
)

function DashboardPage() {
  const analyticsMetrics = useAnalyticsMetrics()
  const overviewMetrics = useDashboardMetrics()
  const todayLabel = new Intl.DateTimeFormat('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date())

  return (
    <main className="space-y-6">
      <section className="overflow-hidden rounded-[32px] border border-white/80 bg-white/78 p-6 shadow-[0_22px_60px_rgba(15,23,42,0.08)] backdrop-blur motion-safe:animate-[rise-in_360ms_ease-out] theme-dark:border-slate-700/80 theme-dark:bg-slate-900/72 theme-dark:shadow-[0_30px_80px_rgba(2,6,23,0.35)] sm:p-7">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl space-y-4">
            <span className="inline-flex rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-emerald-700 theme-dark:border-emerald-500/30 theme-dark:bg-emerald-950/35 theme-dark:text-emerald-200">
              Finance Workspace
            </span>
            <div className="space-y-3">
              <h2 className="font-['Aptos_Display','Trebuchet_MS',sans-serif] text-3xl font-semibold tracking-[-0.04em] text-slate-950 theme-dark:text-slate-50 sm:text-4xl">
                A clear operating view for balance, spending, and transaction
                review.
              </h2>
              <p className="max-w-2xl text-sm leading-7 text-slate-600 theme-dark:text-slate-300 sm:text-base">
                Tracking {overviewMetrics.transactionCount} transactions across{' '}
                {overviewMetrics.activeCategories} categories. The sections
                below now blend searchable records, chart-driven analysis, and
                room for role-aware controls.
              </p>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-[24px] border border-slate-200 bg-slate-50 px-5 py-4 theme-dark:border-slate-700 theme-dark:bg-slate-950/60">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-500 theme-dark:text-slate-400">
                Focus month
              </p>
              <p className="mt-2 text-lg font-semibold text-slate-950 theme-dark:text-slate-50">
                {overviewMetrics.referenceMonthLabel}
              </p>
            </div>
            <div className="rounded-[24px] border border-amber-200 bg-amber-50 px-5 py-4 theme-dark:border-amber-500/30 theme-dark:bg-amber-950/35">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-amber-700 theme-dark:text-amber-200">
                Today
              </p>
              <p className="mt-2 text-lg font-semibold text-amber-950 theme-dark:text-amber-100">
                {todayLabel}
              </p>
            </div>
            <div className="rounded-[24px] border border-emerald-200 bg-emerald-50 px-5 py-4 theme-dark:border-emerald-500/30 theme-dark:bg-emerald-950/35">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-emerald-700 theme-dark:text-emerald-200">
                Persistence
              </p>
              <p className="mt-2 text-lg font-semibold text-emerald-950 theme-dark:text-emerald-100">
                Saved locally
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        id="overview"
        className="grid gap-6"
      >
        <SectionCard
          title="Overview"
          description="Store-backed financial totals are now driving the overview cards."
        >
          <OverviewSummary {...overviewMetrics} />
        </SectionCard>
      </section>

      <section id="analytics" className="grid gap-6 xl:grid-cols-2">
        <SectionCard
          title="Balance trend"
          description="A running monthly view of balance progression across the dataset."
        >
          <Suspense fallback={<ChartPanelFallback />}>
            <BalanceTrendChart data={analyticsMetrics.balanceTrendData} />
          </Suspense>
        </SectionCard>

        <SectionCard
          title="Spending breakdown"
          description="Category-level expense distribution across the recorded history."
        >
          <Suspense fallback={<ChartPanelFallback />}>
            <SpendingBreakdownChart
              data={analyticsMetrics.spendingBreakdownData}
            />
          </Suspense>
        </SectionCard>
      </section>

      <section id="insights">
        <SectionCard
          title="Insights"
          description="A few quick takeaways derived directly from the current finance data."
        >
          <InsightsPanel insights={analyticsMetrics.insights} />
        </SectionCard>
      </section>

      <section id="transactions">
        <SectionCard
          title="Transactions"
          description="Search, filter, and sort every record without leaving the dashboard."
        >
          <TransactionsSection />
        </SectionCard>
      </section>
    </main>
  )
}

export default DashboardPage
