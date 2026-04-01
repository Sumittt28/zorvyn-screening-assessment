import SectionCard from '../components/shared/SectionCard'

const summaryPlaceholders = [
  {
    label: 'Total Balance',
    value: '$48,500.00',
    note: 'Snapshot card ready for live state',
  },
  {
    label: 'Income',
    value: '$12,420.00',
    note: 'Will connect to monthly income totals',
  },
  {
    label: 'Expenses',
    value: '$7,280.00',
    note: 'Will reflect spending categories',
  },
]

const insightPlaceholders = [
  'Spending trend summary will surface here.',
  'Monthly comparison will be calculated from store data.',
  'Role-aware actions will appear once admin controls land.',
]

function DashboardPage() {
  const todayLabel = new Intl.DateTimeFormat('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date())

  return (
    <main className="space-y-6">
      <section className="overflow-hidden rounded-[32px] border border-white/80 bg-white/78 p-6 shadow-[0_22px_60px_rgba(15,23,42,0.08)] backdrop-blur sm:p-7">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl space-y-4">
            <span className="inline-flex rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-emerald-700">
              Finance Workspace
            </span>
            <div className="space-y-3">
              <h2 className="font-['Aptos_Display','Trebuchet_MS',sans-serif] text-3xl font-semibold tracking-[-0.04em] text-slate-950 sm:text-4xl">
                A clear operating view for balance, spending, and transaction
                review.
              </h2>
              <p className="max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">
                The structure is ready for transactional data, analytics, and
                role-aware controls. Each section below is scoped so the next
                commits can add behavior without disturbing the layout.
              </p>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-[24px] border border-slate-200 bg-slate-50 px-5 py-4">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-500">
                Window
              </p>
              <p className="mt-2 text-lg font-semibold text-slate-950">
                April planning cycle
              </p>
            </div>
            <div className="rounded-[24px] border border-amber-200 bg-amber-50 px-5 py-4">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-amber-700">
                Today
              </p>
              <p className="mt-2 text-lg font-semibold text-amber-950">
                {todayLabel}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section
        id="overview"
        className="grid gap-6 xl:grid-cols-[minmax(0,1.7fr)_minmax(300px,0.9fr)]"
      >
        <SectionCard
          title="Overview"
          description="Summary cards and the balance trend chart will live here."
        >
          <div className="grid gap-4 md:grid-cols-3">
            {summaryPlaceholders.map((item) => (
              <article
                key={item.label}
                className="rounded-[24px] border border-slate-200 bg-slate-50 px-5 py-5 transition hover:-translate-y-0.5 hover:border-emerald-200 hover:shadow-[0_16px_40px_rgba(15,23,42,0.06)]"
              >
                <p className="text-sm font-medium text-slate-500">{item.label}</p>
                <p className="mt-5 text-3xl font-semibold tracking-[-0.04em] text-slate-950">
                  {item.value}
                </p>
                <p className="mt-3 text-sm leading-6 text-slate-500">
                  {item.note}
                </p>
              </article>
            ))}
          </div>
        </SectionCard>

        <SectionCard
          title="Balance trend"
          description="This space is reserved for the time-based chart."
        >
          <div className="flex min-h-72 items-center justify-center rounded-[24px] border border-dashed border-slate-300 bg-[linear-gradient(180deg,_rgba(248,250,252,0.6),_rgba(241,245,249,0.95))] px-6 text-center">
            <p className="max-w-xs text-sm leading-6 text-slate-500">
              Chart scaffolding is in place. Recharts data wiring comes in the
              analytics phase.
            </p>
          </div>
        </SectionCard>
      </section>

      <section
        id="analytics"
        className="grid gap-6 xl:grid-cols-[minmax(0,1.35fr)_minmax(320px,0.95fr)]"
      >
        <SectionCard
          title="Spending breakdown"
          description="Category-level visualization placeholder."
        >
          <div className="grid min-h-72 place-items-center rounded-[24px] border border-dashed border-slate-300 bg-slate-50 px-6 text-center">
            <p className="max-w-xs text-sm leading-6 text-slate-500">
              The category chart will sit here alongside the financial story.
            </p>
          </div>
        </SectionCard>

        <SectionCard
          id="insights"
          title="Insights preview"
          description="Derived callouts will use the same panel once calculations are ready."
        >
          <div className="space-y-3">
            {insightPlaceholders.map((item) => (
              <div
                key={item}
                className="rounded-[22px] border border-slate-200 bg-slate-50 px-4 py-4 text-sm leading-6 text-slate-600"
              >
                {item}
              </div>
            ))}
          </div>
        </SectionCard>
      </section>

      <section id="transactions">
        <SectionCard
          title="Transactions"
          description="Search, filters, sorting, and the table will land in this section."
        >
          <div className="space-y-5">
            <div className="grid gap-3 md:grid-cols-[minmax(0,1fr)_200px_200px]">
              <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-400">
                Search transactions
              </div>
              <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-400">
                Filter category
              </div>
              <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-400">
                Filter type
              </div>
            </div>

            <div className="overflow-hidden rounded-[24px] border border-slate-200">
              <div className="grid grid-cols-[1.1fr_0.8fr_1fr_0.8fr] gap-3 border-b border-slate-200 bg-slate-50 px-4 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                <span>Date</span>
                <span>Amount</span>
                <span>Category</span>
                <span>Type</span>
              </div>

              <div className="space-y-3 bg-white p-4">
                {[1, 2, 3, 4].map((row) => (
                  <div
                    key={row}
                    className="grid grid-cols-[1.1fr_0.8fr_1fr_0.8fr] gap-3 rounded-2xl border border-slate-100 bg-slate-50/60 px-4 py-4 text-sm text-slate-400"
                  >
                    <span>Pending data</span>
                    <span>--</span>
                    <span>--</span>
                    <span>--</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </SectionCard>
      </section>
    </main>
  )
}

export default DashboardPage
