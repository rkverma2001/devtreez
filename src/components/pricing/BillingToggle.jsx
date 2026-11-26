import { track } from "../../lib/analytics";
import CurrencyToggle from "./CurrencyToggle";

const options = [
  { value: "monthly", label: "Monthly" },
  { value: "annual", label: "Annual" },
];

/** Monthly / annual switch, exposed to assistive tech as a radio group. */
export default function BillingToggle({ billing, onChange, location = "pricing" }) {
  const choose = (value) => {
    if (value === billing) return;
    onChange(value);
    track("toggle_billing", { billing: value, location });
  };

  const onKeyDown = (e) => {
    if (["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(e.key)) {
      e.preventDefault();
      const next = billing === "monthly" ? "annual" : "monthly";
      choose(next);
      e.currentTarget.parentElement.querySelector(`[data-value="${next}"]`)?.focus();
    }
  };

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="flex flex-wrap items-center justify-center gap-3">
      <div role="radiogroup" aria-label="Billing period" className="inline-flex rounded-full border border-white/15 bg-white/5 p-1">
        {options.map((o) => (
          <button
            key={o.value}
            type="button"
            role="radio"
            data-value={o.value}
            aria-checked={billing === o.value}
            tabIndex={billing === o.value ? 0 : -1}
            onClick={() => choose(o.value)}
            onKeyDown={onKeyDown}
            className={`min-h-11 px-6 rounded-full text-sm font-semibold transition-colors cursor-pointer ${
              billing === o.value ? "bg-brand text-on-brand" : "text-gray-300 hover:text-white"
            }`}
          >
            {o.label}
          </button>
        ))}
      </div>
      <CurrencyToggle location={location} />
      </div>
      <p className="text-xs text-gray-400">Annual: 12 months for the price of 10, paid upfront. ₹ for clients in India, $ for international clients.</p>
    </div>
  );
}
