import Reveal from "./Reveal";

/** Plain section with an optional eyebrow, H2 and intro, used across the inner pages. */
export default function Section({ id, eyebrow, title, intro, children, className = "", width = "max-w-7xl", align = "left", tone }) {
  const headId = id ? `${id}-heading` : undefined;
  return (
    <section id={id} aria-labelledby={headId} className={`scroll-mt-28 py-16 lg:py-24 ${tone === "band" ? "relative border-y border-white/10 bg-gradient-to-b from-surface via-surface/60 to-ink" : ""} ${className}`}>
      <div className={`${width} mx-auto px-4 sm:px-6 lg:px-8`}>
        {(eyebrow || title) && (
          <Reveal className={`max-w-3xl ${align === "center" ? "mx-auto text-center" : ""}`}>
            {eyebrow && <p className="text-brand text-xs font-semibold uppercase tracking-[0.2em]">{eyebrow}</p>}
            {title && (
              <h2 id={headId} className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-tight">
                {title}
              </h2>
            )}
            {intro && <p className="mt-5 text-lg text-gray-300 leading-relaxed">{intro}</p>}
          </Reveal>
        )}
        <div className={eyebrow || title ? "mt-10 lg:mt-14" : ""}>{children}</div>
      </div>
    </section>
  );
}
