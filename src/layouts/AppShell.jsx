import RoleSwitcher from '../components/shared/RoleSwitcher'
import ThemeToggle from '../components/shared/ThemeToggle'

const navigationItems = [
  { label: 'Overview', href: '#overview' },
  { label: 'Analytics', href: '#analytics' },
  { label: 'Transactions', href: '#transactions' },
  { label: 'Insights', href: '#insights' },
]

const focusAreas = [
  'Daily balance visibility',
  'Clear role boundaries',
  'Fast transaction review',
]

function AppShell({ children }) {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(15,118,110,0.22),_transparent_24%),radial-gradient(circle_at_top_right,_rgba(245,158,11,0.16),_transparent_21%),linear-gradient(180deg,_#f8f4ec_0%,_#f5efe1_100%)] px-4 py-4 text-slate-900 transition-colors duration-300 theme-dark:bg-[radial-gradient(circle_at_top_left,_rgba(13,148,136,0.2),_transparent_22%),radial-gradient(circle_at_top_right,_rgba(59,130,246,0.16),_transparent_24%),linear-gradient(180deg,_#07111f_0%,_#0a1523_100%)] theme-dark:text-slate-100 sm:px-6 sm:py-6 lg:px-8 lg:py-8">
      <div className="mx-auto grid max-w-[1440px] gap-6 lg:grid-cols-[300px_minmax(0,1fr)]">
        <aside className="overflow-hidden rounded-[32px] border border-white/80 bg-slate-950 text-slate-100 shadow-[0_28px_70px_rgba(15,23,42,0.18)] motion-safe:animate-[rise-in_420ms_ease-out] theme-dark:border-slate-700/90 theme-dark:bg-slate-900/90 theme-dark:shadow-[0_28px_80px_rgba(2,6,23,0.45)] lg:sticky lg:top-6 lg:max-h-[calc(100vh-3rem)] lg:overflow-y-auto">
          <div className="space-y-8 p-6 sm:p-7">
            <div className="space-y-4">
              <span className="inline-flex rounded-full border border-white/15 bg-white/8 px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-amber-200">
                Ledger Vista
              </span>
              <div className="space-y-3">
                <h1 className="font-['Aptos_Display','Trebuchet_MS',sans-serif] text-3xl font-semibold tracking-[-0.04em] text-white">
                  Finance dashboard built for day-to-day decisions.
                </h1>
                <p className="text-sm leading-6 text-slate-300">
                  A calm operations view for budgets, spending trends, and
                  transaction reviews.
                </p>
              </div>
            </div>

            <nav aria-label="Dashboard sections" className="space-y-2">
              {navigationItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm font-medium text-slate-200 transition hover:border-amber-300/45 hover:bg-white/[0.08] hover:text-white"
                >
                  <span>{item.label}</span>
                  <span className="text-xs text-slate-400">Jump</span>
                </a>
              ))}
            </nav>

            <ThemeToggle />

            <RoleSwitcher />

            <div className="rounded-[28px] border border-white/10 bg-white/[0.06] p-5 theme-dark:border-white/8 theme-dark:bg-white/[0.04]">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-400">
                Build focus
              </p>
              <ul className="mt-4 space-y-3 text-sm text-slate-200">
                {focusAreas.map((item) => (
                  <li
                    key={item}
                    className="rounded-2xl border border-white/8 bg-black/10 px-4 py-3"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </aside>

        <div className="space-y-6 motion-safe:animate-[rise-in_520ms_ease-out]">
          {children}
        </div>
      </div>
    </div>
  )
}

export default AppShell
