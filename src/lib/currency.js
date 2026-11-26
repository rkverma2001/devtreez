import { useSyncExternalStore } from "react";

// Pricing currency: INR for clients in India, USD for international clients.
// Default comes from the device's time zone (no IP lookup, nothing sent anywhere);
// a visitor's own choice is remembered in localStorage.
const KEY = "dtz-currency";
const EVENT = "dtz-currency-change";

export function detectCurrency() {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    return tz === "Asia/Kolkata" || tz === "Asia/Calcutta" ? "INR" : "USD";
  } catch {
    return "INR";
  }
}

export function getCurrency() {
  if (typeof window === "undefined") return "INR";
  try {
    const saved = localStorage.getItem(KEY);
    if (saved === "INR" || saved === "USD") return saved;
  } catch {
    /* storage unavailable */
  }
  return detectCurrency();
}

export function setCurrency(currency) {
  try {
    localStorage.setItem(KEY, currency);
  } catch {
    /* storage unavailable: applies to this page view */
  }
  window.dispatchEvent(new Event(EVENT));
}

const subscribe = (fn) => {
  window.addEventListener(EVENT, fn);
  window.addEventListener("storage", fn);
  return () => {
    window.removeEventListener(EVENT, fn);
    window.removeEventListener("storage", fn);
  };
};

/** Current pricing currency. Pre-rendered HTML shows INR; the visitor's currency applies after hydration. */
export const useCurrency = () => useSyncExternalStore(subscribe, getCurrency, () => "INR");
