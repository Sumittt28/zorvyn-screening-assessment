function ChartPanelFallback() {
  return (
    <div className="grid min-h-80 place-items-center rounded-[24px] border border-dashed border-slate-300 bg-slate-50 px-6 text-center theme-dark:border-slate-700 theme-dark:bg-slate-950/45">
      <div className="space-y-3">
        <div className="mx-auto h-3 w-36 rounded-full bg-slate-200 theme-dark:bg-slate-800" />
        <div className="mx-auto h-3 w-24 rounded-full bg-slate-200 theme-dark:bg-slate-800" />
      </div>
    </div>
  )
}

export default ChartPanelFallback
