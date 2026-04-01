import { themeOptions, useFinanceStore } from '../../store/useFinanceStore'

const copyByTheme = {
  light: 'Light mode keeps the dashboard bright for daytime review.',
  dark: 'Dark mode softens contrast for extended sessions and low-light use.',
}

function ThemeToggle() {
  const theme = useFinanceStore((state) => state.theme)
  const setTheme = useFinanceStore((state) => state.setTheme)

  return (
    <div className="rounded-[28px] border border-white/10 bg-white/[0.06] p-5">
      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-400">
        Interface theme
      </p>
      <div className="mt-4 grid grid-cols-2 gap-2 rounded-[20px] bg-black/15 p-1">
        {themeOptions.map((option) => {
          const isActive = option === theme

          return (
            <button
              key={option}
              type="button"
              onClick={() => setTheme(option)}
              className={`rounded-2xl px-4 py-3 text-sm font-medium capitalize transition focus-visible:ring-4 focus-visible:ring-white/15 ${
                isActive
                  ? 'bg-white text-slate-950 shadow-[0_10px_30px_rgba(15,23,42,0.18)]'
                  : 'text-slate-300 hover:bg-white/[0.08] hover:text-white'
              }`}
            >
              {option}
            </button>
          )
        })}
      </div>
      <p className="mt-4 text-sm leading-6 text-slate-300">
        {copyByTheme[theme]}
      </p>
    </div>
  )
}

export default ThemeToggle
