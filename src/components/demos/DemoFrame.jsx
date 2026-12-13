export default function DemoFrame({ title, children, note = "Concept demonstration · simulated data · not a client project" }) {
  return (
    <div className="rounded-3xl border border-white/10 bg-surface overflow-hidden">
      <div className="flex items-center gap-3 px-5 py-3 border-b border-white/10 bg-white/[0.02]">
        <div className="flex gap-1.5" aria-hidden="true">
          <span className="w-3 h-3 rounded-full bg-red-400/70" />
          <span className="w-3 h-3 rounded-full bg-yellow-400/70" />
          <span className="w-3 h-3 rounded-full bg-brand/70" />
        </div>
        <span className="text-sm font-medium text-gray-300 truncate">{title}</span>
        <span className="ml-auto inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-brand/10 border border-brand/30 text-brand text-[11px] font-semibold uppercase tracking-wider shrink-0">
          Demo
        </span>
      </div>
      <div className="p-5 sm:p-6">{children}</div>
      <p className="px-6 pb-4 text-xs text-gray-400">{note}</p>
    </div>
  );
}
