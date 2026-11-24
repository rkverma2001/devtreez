import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { PRIMARY_CTA } from "../../data/siteContent";
import { track } from "../../lib/analytics";
import Reveal from "../ui/Reveal";

/** Closing call to action used at the end of inner pages. */
export default function ReviewCta({
  title = "Not sure where to start?",
  text = "A free 30-minute Business Systems Review maps your tools, vendors and bottlenecks, and shows which plan fits. No obligation.",
  location = "page_cta",
}) {
  return (
    <section className="px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
      <Reveal className="relative max-w-6xl mx-auto overflow-hidden rounded-[2rem] border border-brand/30 bg-gradient-to-br from-brand/15 via-surface to-aqua/10 px-6 py-14 sm:px-12 text-center">
        <div className="absolute inset-0 bg-grid pointer-events-none [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_75%)]" />
        <div className="relative">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">{title}</h2>
          <p className="mt-5 text-lg text-gray-300 max-w-2xl mx-auto">{text}</p>
          <div className="mt-9 flex flex-col sm:flex-row justify-center gap-3">
            <Link
              to={PRIMARY_CTA.to}
              onClick={() => track("book_review_click", { location })}
              className="group min-h-12 inline-flex items-center justify-center gap-2 rounded-full bg-brand px-7 py-3.5 font-semibold text-black hover:bg-volt transition-colors"
            >
              {PRIMARY_CTA.label} <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" aria-hidden="true" />
            </Link>
            <Link
              to="/pricing"
              className="min-h-12 inline-flex items-center justify-center rounded-full border border-white/20 px-7 py-3.5 font-semibold hover:border-brand/60 hover:text-brand transition-colors"
            >
              See plans &amp; pricing
            </Link>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
