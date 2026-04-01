function App() {
  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(245,158,11,0.18),_transparent_24%),linear-gradient(180deg,_#fffaf0_0%,_#fffdf8_46%,_#f7f3ea_100%)] px-6 py-10 text-slate-900">
      <div className="mx-auto flex min-h-[calc(100vh-5rem)] max-w-6xl items-center justify-center rounded-[32px] border border-white/70 bg-white/72 p-10 text-center shadow-[0_24px_70px_rgba(15,23,42,0.08)] backdrop-blur">
        <div className="max-w-2xl space-y-5">
          <span className="inline-flex rounded-full border border-amber-200 bg-amber-50 px-4 py-1 text-sm font-medium text-amber-700">
            Finance Dashboard
          </span>
          <div className="space-y-3">
            <h1 className="font-['Aptos_Display','Trebuchet_MS',sans-serif] text-4xl font-semibold tracking-[-0.03em] text-slate-950 sm:text-5xl">
              Project scaffold is ready for the dashboard build.
            </h1>
            <p className="text-base leading-7 text-slate-600 sm:text-lg">
              Vite, Tailwind, Zustand, and Recharts are installed. The next
              commits will layer in the actual finance experience module by
              module.
            </p>
          </div>
        </div>
      </div>
    </main>
  )
}

export default App
