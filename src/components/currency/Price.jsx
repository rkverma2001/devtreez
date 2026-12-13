import { displayPrice } from "../../lib/currency/format";
import { useDisplayCurrency } from "../../lib/currency/store";
import { providerInfo } from "../../lib/currency/rates";

/**
 * A USD-based price shown in the visitor's display currency.
 * `usd` is the canonical amount; `plus` adds "+" for "from" prices; `unit` e.g. "/month".
 */
export function Price({ usd, plus = false, unit = "", className = "", testId }) {
  const { currency, rates } = useDisplayCurrency();
  const p = displayPrice(usd, currency, rates);
  return (
    <span className={className} data-testid={testId} data-currency={p.currency} title={p.approximate ? `Approximately ${p.text}; billed as quoted (USD ${usd.toLocaleString("en-US")})` : undefined}>
      {p.approximate && <span aria-label="approximately">≈ </span>}
      {p.text}
      {plus && "+"}
      {unit && <span className="text-[0.55em] font-medium text-gray-400"> {unit}</span>}
    </span>
  );
}

const dateFmt = (iso) => {
  try {
    return new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
  } catch {
    return "";
  }
};

/** Explains what converted prices mean. Shown wherever global prices appear. */
export function PriceDisclosure({ className = "" }) {
  const { currency, rates, updatedAt, provider, status } = useDisplayCurrency();
  const converting = currency !== "USD";
  const info = providerInfo(provider);
  return (
    <p className={`text-xs text-gray-400 leading-relaxed ${className}`} data-testid="price-disclosure">
      Starting prices in US dollars. Final pricing depends on scope and requirements, and is confirmed in a written quotation.
      {converting && rates && (
        <>
          {" "}Amounts in {currency} are approximate conversions{updatedAt ? ` using rates updated ${dateFmt(updatedAt)}` : ""}
          {info && (
            <>
              {" "}(
              <a href={info.attribution.href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-gray-200">
                {info.attribution.label}
              </a>
              )
            </>
          )}
          .
        </>
      )}
      {converting && !rates && status === "error" && " Currency conversion is unavailable right now, so prices are shown in US dollars."}
      {" "}The display currency doesn’t change the billing currency, which is set in your proposal and invoice. Taxes and third-party costs are extra.
    </p>
  );
}
