import { comparisonRows, plans as defaultPlans, planPrice } from "../../data/plans";
import { useIndiaPlans } from "../../lib/siteConfig";
import Accordion from "../ui/Accordion";
import { SharedScopeStatement } from "./PlanCards";

/**
 * Full plan comparison. Desktop (lg+): a table with row headers. Smaller screens: one
 * accordion panel per plan listing every row, so nothing is clipped horizontally.
 */
export default function PlanComparison({ billing }) {
  const plans = useIndiaPlans(defaultPlans);
  return (
    <div>
      <SharedScopeStatement className="mb-8" />

      {/* Desktop table */}
      <div className="hidden lg:block overflow-hidden rounded-3xl border border-white/10" data-testid="comparison-table">
        <table className="w-full table-fixed text-sm">
          <caption className="sr-only">Plan comparison: what each plan covers</caption>
          <thead>
            <tr className="bg-white/[0.04]">
              <th scope="col" className="w-[19%] p-4 text-left text-gray-400 font-semibold">Plan</th>
              {plans.map((p) => {
                const price = planPrice(p, billing);
                return (
                  <th key={p.id} scope="col" className={`p-4 text-left align-top ${p.featured ? "bg-brand/10" : ""}`}>
                    <span className="block font-display text-lg font-bold text-white">{p.name}</span>
                    <span className="block mt-1 font-semibold text-brand">{price.amount ? `${price.amount}${price.unit === "/month" ? "/month" : "/year"}` : price.note}</span>
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody>
            {comparisonRows.map((row, i) => (
              <tr key={row.key} className={i % 2 ? "bg-white/[0.02]" : ""}>
                <th scope="row" className="p-4 text-left align-top font-semibold text-gray-200">{row.label}</th>
                {plans.map((p) => (
                  <td key={p.id} className={`p-4 align-top text-gray-300 leading-relaxed ${p.featured ? "bg-brand/[0.06]" : ""}`}>
                    {p.rows[row.key]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile and tablet: per-plan accordion */}
      <div className="lg:hidden" data-testid="comparison-accordion">
        <Accordion
          defaultOpen={1}
          items={plans.map((p) => {
            const price = planPrice(p, billing);
            return {
              id: p.id,
              title: `${p.name} — ${price.amount ? `${price.amount}${price.unit === "/month" ? "/month" : "/year"}` : price.note}`,
              content: (
                <dl className="space-y-4">
                  {comparisonRows.map((row) => (
                    <div key={row.key}>
                      <dt className="text-xs uppercase tracking-wider text-gray-400">{row.label}</dt>
                      <dd className="mt-1 text-gray-200">{p.rows[row.key]}</dd>
                    </div>
                  ))}
                </dl>
              ),
            };
          })}
        />
      </div>
    </div>
  );
}
