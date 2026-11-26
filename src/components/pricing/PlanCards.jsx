import { Link } from "react-router-dom";
import { ArrowRight, Check, Info } from "lucide-react";
import { CURRENCIES, plans, planPrice, PRICING_BASIS, SHARED_SCOPE_STATEMENT } from "../../data/plans";
import { useCurrency } from "../../lib/currency";
import { PRIMARY_CTA } from "../../data/siteContent";
import { track } from "../../lib/analytics";

/** The shared-scope statement that must sit beside every plan comparison. */
export function SharedScopeStatement({ className = "" }) {
  return (
    <div className={`flex gap-3 rounded-2xl border border-brand/30 bg-brand/10 p-5 text-sm sm:text-base text-gray-200 leading-relaxed ${className}`}>
      <Info size={20} className="shrink-0 mt-0.5 text-brand" aria-hidden="true" />
      <p data-testid="shared-scope-statement">{SHARED_SCOPE_STATEMENT}</p>
    </div>
  );
}

const highlights = (plan) =>
  plan.id === "custom"
    ? plan.customDetails
    : [plan.rows.coverage, plan.rows.hours, plan.rows.support, plan.rows.reviews, plan.rows.ai];

/** Plan cards with the price for the selected billing period. `compact` shows fewer details. */
export default function PlanCards({ billing, location = "pricing", compact = false }) {
  const currency = useCurrency();
  return (
    <div>
      <SharedScopeStatement className="mb-8" />
      <ul className="grid sm:grid-cols-2 xl:grid-cols-4 gap-5" aria-label="Plans">
        {plans.map((plan) => {
          const price = planPrice(plan, billing, currency);
          return (
            <li
              key={plan.id}
              data-testid={`plan-${plan.id}`}
              className={`relative flex flex-col rounded-3xl border p-6 sm:p-7 ${
                plan.featured ? "border-brand/60 bg-surface ring-1 ring-brand/40" : "border-white/10 bg-surface"
              }`}
            >
              {plan.featured && (
                <span className="absolute -top-3 left-6 rounded-full bg-brand px-3 py-1 text-xs font-bold text-on-brand">Popular with growing teams</span>
              )}
              <h3 className="font-display text-2xl font-bold">{plan.name}</h3>
              <p className="mt-2 text-sm text-gray-400 min-h-[3rem]">{plan.rows.bestFor}</p>

              <div className="mt-5" aria-live="polite">
                {price.amount ? (
                  <p className="flex flex-wrap items-baseline gap-x-1.5">
                    <span className="font-display text-3xl sm:text-4xl font-bold tabular-nums" data-testid={`price-${plan.id}`}>{price.amount}</span>
                    <span className="text-sm text-gray-400">{price.unit}</span>
                  </p>
                ) : (
                  <p className="font-display text-lg font-semibold leading-snug" data-testid={`price-${plan.id}`}>{price.note}</p>
                )}
                {price.amount && <p className="mt-1 text-xs text-gray-400">{price.note} · {CURRENCIES[currency].taxNote}</p>}
              </div>

              {!compact && (
                <ul className="mt-6 space-y-2.5 text-sm text-gray-300 flex-1">
                  {highlights(plan).map((h) => (
                    <li key={h} className="flex gap-2.5">
                      <Check size={16} className="shrink-0 mt-0.5 text-brand" aria-hidden="true" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              )}

              <Link
                to={PRIMARY_CTA.to}
                state={{ plan: plan.name }}
                onClick={() => track("select_plan", { plan: plan.id, billing, currency, location })}
                className={`mt-7 min-h-11 inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-colors ${
                  plan.featured ? "bg-brand text-on-brand hover:bg-volt" : "border border-white/15 hover:border-brand/60 hover:text-brand"
                }`}
              >
                Choose after a free review <ArrowRight size={16} aria-hidden="true" />
                <span className="sr-only">: {plan.name} plan</span>
              </Link>
            </li>
          );
        })}
      </ul>
      <p className="mt-6 text-center text-xs sm:text-sm text-gray-400">{PRICING_BASIS[currency]}</p>
    </div>
  );
}
