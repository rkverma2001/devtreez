import { BASE_CURRENCY, getCurrencyInfo } from "./currencies";

const formatters = new Map();
function formatter(currency, digits) {
  const key = `${currency}:${digits}`;
  if (!formatters.has(key)) {
    const { locale } = getCurrencyInfo(currency);
    formatters.set(
      key,
      new Intl.NumberFormat(locale, { style: "currency", currency, minimumFractionDigits: digits, maximumFractionDigits: digits })
    );
  }
  return formatters.get(key);
}

/** Format an amount in a currency. Prices are shown in whole units (JPY has no minor unit anyway). */
export function formatMoney(amount, currency = BASE_CURRENCY, { decimals = 0 } = {}) {
  const digits = currency === "JPY" ? 0 : decimals;
  return formatter(currency, digits).format(amount);
}

/**
 * Convert a USD amount for display. Returns null when no usable rate exists, so callers
 * fall back to the canonical USD amount instead of showing a wrong number.
 */
export function convertFromUsd(usd, currency, rates) {
  if (currency === BASE_CURRENCY) return usd;
  const rate = rates?.[currency];
  if (typeof rate !== "number" || !Number.isFinite(rate) || rate <= 0) return null;
  return Math.round(usd * rate);
}

/**
 * Display a USD price in the chosen currency.
 * -> { text, approximate, currency } where `currency` is what is actually shown.
 */
export function displayPrice(usd, currency, rates) {
  const converted = convertFromUsd(usd, currency, rates);
  if (converted === null) return { text: formatMoney(usd, BASE_CURRENCY), approximate: false, currency: BASE_CURRENCY };
  return { text: formatMoney(converted, currency), approximate: currency !== BASE_CURRENCY, currency };
}
