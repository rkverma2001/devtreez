// Slow-moving aurora light, a fading grid and film grain: the backdrop for heroes without a photo.
// Colours come from --aurora-* tokens (vivid in dark mode, a faint wash in light mode).
export default function AuroraBackdrop({ className = "" }) {
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      <div className="aurora-blob" style={{ background: "var(--aurora-1)", width: "46rem", height: "30rem", left: "-8rem", top: "-6rem", animation: "aurora-drift-1 22s ease-in-out infinite" }} />
      <div className="aurora-blob" style={{ background: "var(--aurora-2)", width: "40rem", height: "28rem", right: "-10rem", top: "2rem", animation: "aurora-drift-2 26s ease-in-out infinite" }} />
      <div className="aurora-blob" style={{ background: "var(--aurora-3)", width: "34rem", height: "22rem", left: "35%", top: "12rem", animation: "aurora-drift-3 30s ease-in-out infinite" }} />
      <div className="aurora-grid" />
      <div className="aurora-noise" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-ink" />
    </div>
  );
}
