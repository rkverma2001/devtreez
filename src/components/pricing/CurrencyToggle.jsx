import { CURRENCIES } from "../../data/plans";
import { setCurrency, useCurrency } from "../../lib/currency";
import { track } from "../../lib/analytics";

const options = [
  { value: "INR", label: CURRENCIES.INR.label, hint: "India" },
  { value: "USD", label: CURRENCIES.USD.label, hint: "International" },
];

/** ₹ INR (India) / $ USD (international) switch, exposed as a radio group. */
export default function CurrencyToggle({ location = "pricing" }) {
  const currency = useCurrency();
  const choose = (value) => {
    if (value === currency) return;
    setCurrency(value);
    track("toggle_currency", { currency: value, location });
  };
  const onKeyDown = (e) => {
    if (["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(e.key)) {
      e.preventDefault();
      const next = currency === "INR" ? "USD" : "INR";
      choose(next);
      e.currentTarget.parentElement.querySelector(`[data-value="${next}"]`)?.focus();
    }
  };
  return (
    <div role="radiogroup" aria-label="Currency" className="inline-flex rounded-full border border-white/15 bg-white/5 p-1">
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          role="radio"
          data-value={o.value}
          aria-checked={currency === o.value}
          tabIndex={currency === o.value ? 0 : -1}
          onClick={() => choose(o.value)}
          onKeyDown={onKeyDown}
          title={o.hint}
          className={`min-h-11 px-5 rounded-full text-sm font-semibold transition-colors cursor-pointer ${
            currency === o.value ? "bg-brand text-on-brand" : "text-gray-300 hover:text-white"
          }`}
        >
          {o.label}
          <span className="sr-only"> ({o.hint})</span>
        </button>
      ))}
    </div>
  );
}
