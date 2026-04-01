import { roleOptions, useFinanceStore } from '../../store/useFinanceStore'

function RoleSwitcher() {
  const role = useFinanceStore((state) => state.role)
  const setRole = useFinanceStore((state) => state.setRole)

  return (
    <div className="rounded-[28px] border border-white/10 bg-white/[0.06] p-5">
      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-400">
        Active role
      </p>
      <div className="mt-4 grid grid-cols-2 gap-2 rounded-[20px] bg-black/15 p-1">
        {roleOptions.map((option) => {
          const isActive = option === role

          return (
            <button
              key={option}
              type="button"
              onClick={() => setRole(option)}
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
        {role === 'admin'
          ? 'Admin mode unlocks add and edit actions in the transaction section.'
          : 'Viewer mode keeps the dashboard read-only for safe review.'}
      </p>
    </div>
  )
}

export default RoleSwitcher
