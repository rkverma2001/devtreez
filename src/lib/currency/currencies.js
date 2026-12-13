// Display currencies. USD is the canonical currency for international prices; every other
// amount is converted for display only and never stored as a price.
export const BASE_CURRENCY = "USD";

// `locale` controls number formatting (grouping, symbol position). English locales are used
// throughout so the page reads consistently. Dollar currencies other than USD use en-US so they
// show an unambiguous symbol (CA$, A$, NZ$, SGD) instead of a bare "$". JPY has no minor unit.
export const CURRENCIES = [
  { code: "USD", name: "US Dollar", locale: "en-US" },
  { code: "INR", name: "Indian Rupee", locale: "en-IN" },
  { code: "GBP", name: "British Pound", locale: "en-GB" },
  { code: "EUR", name: "Euro", locale: "en-IE" },
  { code: "CAD", name: "Canadian Dollar", locale: "en-US" },
  { code: "AUD", name: "Australian Dollar", locale: "en-US" },
  { code: "AED", name: "UAE Dirham", locale: "en-AE" },
  { code: "SGD", name: "Singapore Dollar", locale: "en-US" },
  { code: "NZD", name: "New Zealand Dollar", locale: "en-US" },
  { code: "CHF", name: "Swiss Franc", locale: "en-CH" },
  { code: "JPY", name: "Japanese Yen", locale: "en-JP" },
  { code: "SAR", name: "Saudi Riyal", locale: "en-SA" },
];

export const CURRENCY_CODES = CURRENCIES.map((c) => c.code);
export const getCurrencyInfo = (code) => CURRENCIES.find((c) => c.code === code) ?? CURRENCIES[0];
/** Short symbol for a currency ("$", "₹", "£"…); codes such as AED that have no symbol return the code. */
export function currencySymbol(code) {
  try {
    const part = new Intl.NumberFormat("en", { style: "currency", currency: code, currencyDisplay: "narrowSymbol" })
      .formatToParts(0)
      .find((p) => p.type === "currency");
    return part?.value ?? code;
  } catch {
    return code;
  }
}

/** "$ USD", "₹ INR", "£ GBP"; currencies without a symbol show just the code ("AED"). */
export const currencyBadge = (code) => {
  const s = currencySymbol(code);
  return s === code ? code : `${s} ${code}`;
};

export const isSupportedCurrency = (code) => CURRENCY_CODES.includes(code);

// Official fixed pegs to the US dollar, used only when a rate provider doesn't publish these
// currencies (the ECB feed omits them). These are central-bank pegs, not market rates.
export const USD_PEGS = { AED: 3.6725, SAR: 3.75 };
