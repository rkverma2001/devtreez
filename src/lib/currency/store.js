import { useEffect, useSyncExternalStore } from "react";
import { BASE_CURRENCY, isSupportedCurrency } from "./currencies";
import { loadRates } from "./rates";

// Shared display-currency state for every price on the site.
// Display only: it never changes contract, invoice or payment currency, or tax treatment.
const PREF_KEY = "dtz-currency";
const listeners = new Set();
let state = { currency: BASE_CURRENCY, rates: null, updatedAt: null, provider: null, status: "idle" };
let loading = null;
let initialised = false;

const emit = () => listeners.forEach((l) => l());
const set = (patch) => {
  state = { ...state, ...patch };
  emit();
};

function readPreference() {
  try {
    const saved = localStorage.getItem(PREF_KEY);
    return isSupportedCurrency(saved) ? saved : null;
  } catch {
    return null;
  }
}

function init() {
  if (initialised || typeof window === "undefined") return;
  initialised = true;
  const saved = readPreference();
  if (saved && saved !== state.currency) state = { ...state, currency: saved };
}

/** Load rates once per page (cached across visits). Safe to call many times. */
export function ensureRates() {
  if (state.rates || loading) return loading;
  set({ status: "loading" });
  loading = loadRates()
    .then((r) => set(r ? { rates: r.rates, updatedAt: r.updatedAt, provider: r.provider, status: "ready" } : { status: "error" }))
    .finally(() => {
      loading = null;
    });
  return loading;
}

/** Admin-configured default, used only when the visitor hasn't chosen a currency themselves. */
export function applyDefaultCurrency(code) {
  init();
  if (!isSupportedCurrency(code) || readPreference() || state.currency === code) return;
  set({ currency: code });
  if (code !== BASE_CURRENCY) ensureRates();
}

export function setDisplayCurrency(code) {
  if (!isSupportedCurrency(code)) return;
  try {
    localStorage.setItem(PREF_KEY, code);
  } catch {
    /* storage unavailable: applies to this page view */
  }
  set({ currency: code });
  if (code !== BASE_CURRENCY) ensureRates();
}

const subscribe = (fn) => {
  init();
  listeners.add(fn);
  return () => listeners.delete(fn);
};
const getSnapshot = () => {
  init();
  return state;
};
const SERVER_STATE = Object.freeze({ currency: BASE_CURRENCY, rates: null, updatedAt: null, provider: null, status: "idle" });

/**
 * Current display currency and rates. Pre-rendered HTML always shows USD; a saved preference
 * applies after hydration and rates load only when a non-USD currency is in use.
 */
export function useDisplayCurrency() {
  const s = useSyncExternalStore(subscribe, getSnapshot, () => SERVER_STATE);
  useEffect(() => {
    if (s.currency !== BASE_CURRENCY && !s.rates && s.status !== "loading" && s.status !== "error") ensureRates();
  }, [s.currency, s.rates, s.status]);
  return s;
}

/** Test helper: reset module state. */
export function __resetCurrencyStore() {
  state = { ...SERVER_STATE };
  loading = null;
  initialised = false;
  emit();
}
