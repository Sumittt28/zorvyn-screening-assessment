function SectionCard({ id, title, description, children }) {
  return (
    <section
      id={id}
      className="overflow-hidden rounded-[32px] border border-white/80 bg-white/78 p-6 shadow-[0_22px_60px_rgba(15,23,42,0.08)] backdrop-blur transition duration-300 hover:shadow-[0_26px_72px_rgba(15,23,42,0.1)] motion-safe:animate-[rise-in_560ms_ease-out] sm:p-7"
    >
      <div className="flex flex-col gap-2 border-b border-slate-200 pb-5">
        <h3 className="font-['Aptos_Display','Trebuchet_MS',sans-serif] text-2xl font-semibold tracking-[-0.03em] text-slate-950">
          {title}
        </h3>
        <p className="max-w-2xl text-sm leading-6 text-slate-500">
          {description}
        </p>
      </div>

      <div className="pt-6">{children}</div>
    </section>
  )
}

export default SectionCard
