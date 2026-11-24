import Reveal from "./Reveal";
import AnimatedUnderline from "./AnimatedUnderline";

export default function SectionHeading({ eyebrow, title, highlight, description, align = "center" }) {
  const alignment = align === "center" ? "text-center mx-auto items-center" : "text-left items-start";

  return (
    <Reveal className={`flex flex-col max-w-3xl ${alignment}`}>
      <p className="text-brand text-xs sm:text-sm font-semibold uppercase tracking-[0.14em]">{eyebrow}</p>

      <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight tracking-tight">
        {title} <AnimatedUnderline>{highlight}</AnimatedUnderline>
      </h2>

      {description && (
        <p className="mt-5 text-lg text-gray-400 leading-relaxed">{description}</p>
      )}
    </Reveal>
  );
}
