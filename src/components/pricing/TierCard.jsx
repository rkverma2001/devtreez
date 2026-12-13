import { Link } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import { Price } from "../currency/Price";
import { track } from "../../lib/analytics";

/** A global service pricing card: canonical USD starting price shown in the display currency. */
export default function TierCard({ tier, serviceSlug, cta = "Get Started", featured = false, headingLevel = 3 }) {
  const H = `h${headingLevel}`;
  const quote = tier.plus && tier.basePrice >= 5000;
  const label = quote ? "Request a Quote" : cta;
  return (
    <div
      data-testid={`tier-${tier.id}`}
      className={`relative flex h-full flex-col rounded-3xl border bg-surface p-6 sm:p-7 ${featured ? "border-brand/60 ring-1 ring-brand/40" : "border-white/10"}`}
    >
      <H className="font-display text-xl font-bold">{tier.name}</H>
      <p className="mt-2 text-sm text-gray-400 min-h-[2.5rem]">{tier.description}</p>
      <p className="mt-5 text-xs font-semibold uppercase tracking-wider text-gray-400">Starting from</p>
      <p className="mt-1 font-display text-3xl font-bold tabular-nums">
        <Price usd={tier.basePrice} plus={tier.plus} unit={tier.unit} testId={`tier-price-${tier.id}`} />
      </p>
      <ul className="mt-5 space-y-2.5 text-sm text-gray-300 flex-1">
        {tier.deliverables.map((d) => (
          <li key={d} className="flex gap-2.5">
            <Check size={16} className="shrink-0 mt-0.5 text-brand" aria-hidden="true" />
            <span>{d}</span>
          </li>
        ))}
      </ul>
      <p className="mt-5 text-xs text-gray-400">
        <span className="font-semibold text-gray-300">Ideal for:</span> {tier.idealFor}
      </p>
      <Link
        to="/contact"
        state={{ service: serviceSlug, tier: tier.name }}
        onClick={() => track("quote_request_click", { service: serviceSlug, plan: tier.id })}
        className={`mt-6 min-h-11 inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-colors ${
          featured ? "bg-brand text-on-brand hover:bg-volt" : "border border-white/15 hover:border-brand/60 hover:text-brand"
        }`}
      >
        {label} <ArrowRight size={16} aria-hidden="true" />
        <span className="sr-only">: {tier.name}</span>
      </Link>
    </div>
  );
}
