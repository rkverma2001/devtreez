import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { INDIA_CTA, PRIMARY_CTA } from "../../data/siteContent";
import { track } from "../../lib/analytics";
import Reveal from "../ui/Reveal";

const COPY = {
  global: {
    title: "Let’s talk about what you want to build.",
    text: "A free 20–30 minute consultation to understand your goals, suggest an approach and outline realistic costs and timelines. No obligation.",
    cta: PRIMARY_CTA,
    event: "book_consultation_click",
    secondary: { label: "See pricing", to: "/pricing" },
  },
  india: {
    title: "Not sure where to start?",
    text: "A free 30-minute Business Systems Review maps your tools, vendors and bottlenecks, and shows which plan fits. No obligation.",
    cta: INDIA_CTA,
    event: "book_review_click",
    secondary: { label: "See India plans", to: "/india/plans" },
  },
};

/** Closing call to action used at the end of pages. `market` picks the global or India offer. */
export default function ReviewCta({ market = "global", title, text, location = "page_cta" }) {
  const c = COPY[market] ?? COPY.global;
  return (
    <section className="px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
      <Reveal className="relative max-w-6xl mx-auto overflow-hidden rounded-[2rem] border border-white/10 bg-surface px-6 py-14 sm:px-12 text-center">
        <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">{title ?? c.title}</h2>
        <p className="mt-5 text-lg text-gray-300 max-w-2xl mx-auto">{text ?? c.text}</p>
        <div className="mt-9 flex flex-col sm:flex-row justify-center gap-3">
          <Link
            to={c.cta.to}
            onClick={() => track(c.event, { location })}
            className="group min-h-12 inline-flex items-center justify-center gap-2 rounded-full bg-brand px-7 py-3.5 font-semibold text-on-brand hover:bg-volt transition-colors"
          >
            {c.cta.label} <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" aria-hidden="true" />
          </Link>
          <Link
            to={c.secondary.to}
            className="min-h-12 inline-flex items-center justify-center rounded-full border border-white/20 px-7 py-3.5 font-semibold hover:border-brand/60 hover:text-brand transition-colors"
          >
            {c.secondary.label}
          </Link>
        </div>
      </Reveal>
    </section>
  );
}
