import { useEffect, useId } from "react";
import { ChevronDown } from "lucide-react";
import { CURRENCIES, currencyBadge } from "../../lib/currency/currencies";
import { applyDefaultCurrency, setDisplayCurrency, useDisplayCurrency } from "../../lib/currency/store";
import { useRemoteConfig } from "../../lib/siteConfig";
import { track } from "../../lib/analytics";

/** Display-currency picker. A native <select> keeps it accessible and works on every device. */
/** `className` must include the display utility (default "inline-flex"; e.g. "hidden sm:inline-flex"). */
export default function CurrencySelector({ location = "header", className = "inline-flex", showLabel = false }) {
  const { currency } = useDisplayCurrency();
  const configured = useRemoteConfig()?.currency;
  const id = useId();
  useEffect(() => {
    if (configured?.default) applyDefaultCurrency(configured.default);
  }, [configured?.default]);
  const list = configured?.supported ? CURRENCIES.filter((c) => configured.supported.includes(c.code) || c.code === currency) : CURRENCIES;
  return (
    <div className={`items-center ${className}`}>
      <label htmlFor={id} className={showLabel ? "mr-2 text-sm text-gray-300" : "sr-only"}>
        Display currency
      </label>
      <span className="relative inline-flex min-h-11 items-center gap-1 rounded-full border border-white/15 pl-3 pr-2.5 sm:pl-3.5 sm:pr-3 text-sm font-semibold text-gray-200 hover:border-white/30 focus-within:outline focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-brand">
        <span aria-hidden="true" className="whitespace-nowrap tabular-nums">{currencyBadge(currency)}</span>
        <ChevronDown size={15} aria-hidden="true" className="text-gray-400" />
        <select
          id={id}
          value={currency}
          onChange={(e) => {
            setDisplayCurrency(e.target.value);
            track("currency_change", { currency: e.target.value, location });
          }}
          className="absolute inset-0 h-full w-full cursor-pointer appearance-none opacity-0"
        >
          {list.map((c) => (
            <option key={c.code} value={c.code} className="bg-ink text-white">
              {currencyBadge(c.code)} – {c.name}
            </option>
          ))}
        </select>
      </span>
    </div>
  );
}
