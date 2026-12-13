import { CURRENCY_CODES, USD_PEGS } from "./currencies";

// Exchange-rate providers, tried in order. Each must be free, keyless and CORS-enabled (the site
// has no server), so no secret ever reaches the browser. To switch provider, edit this list:
// `parse` turns the provider's JSON into { rates: { CODE: perUsd }, updatedAt: ISO date }.
export const RATE_PROVIDERS = [
  {
    id: "exchangerate-api",
    name: "ExchangeRate-API",
    url: "https://open.er-api.com/v6/latest/USD",
    attribution: { label: "Rates by Exchange Rate API", href: "https://www.exchangerate-api.com" },
    parse: (json) =>
      json?.result === "success" && json.base_code === "USD"
        ? { rates: json.rates, updatedAt: new Date(json.time_last_update_unix * 1000).toISOString() }
        : null,
  },
  {
    id: "frankfurter",
    name: "Frankfurter (European Central Bank)",
    url: "https://api.frankfurter.dev/v1/latest?base=USD",
    attribution: { label: "Rates from the European Central Bank via Frankfurter", href: "https://frankfurter.dev" },
    // The ECB feed has no AED or SAR; both are pegged to the US dollar, so the official pegs fill them.
    parse: (json) => (json?.base === "USD" && json.rates ? { rates: { ...USD_PEGS, ...json.rates }, updatedAt: `${json.date}T16:00:00Z` } : null),
  },
];

export const CACHE_KEY = "dtz-fx-v1";
export const CACHE_TTL_MS = 12 * 60 * 60 * 1000; // refresh twice a day; providers update daily
export const STALE_LIMIT_MS = 7 * 24 * 60 * 60 * 1000; // never show conversions from rates older than a week
const TIMEOUT_MS = 6000;

/** Keep only supported currencies with sane positive rates. Returns null if nothing usable. */
export function sanitiseRates(raw) {
  if (!raw || typeof raw !== "object") return null;
  const out = { USD: 1 };
  for (const code of CURRENCY_CODES) {
    const v = raw[code];
    if (code !== "USD" && typeof v === "number" && Number.isFinite(v) && v > 0 && v < 100000) out[code] = v;
  }
  return Object.keys(out).length > 1 ? out : null;
}

export function readCache(now = Date.now()) {
  try {
    const c = JSON.parse(localStorage.getItem(CACHE_KEY));
    if (!c?.rates || typeof c.fetchedAt !== "number" || now - c.fetchedAt > STALE_LIMIT_MS) return null;
    return { ...c, fresh: now - c.fetchedAt < CACHE_TTL_MS };
  } catch {
    return null;
  }
}

function writeCache(entry) {
  try {
    localStorage.setItem(CACHE_KEY, JSON.stringify(entry));
  } catch {
    /* storage unavailable: rates are kept for this page view */
  }
}

async function fetchJson(url, fetchImpl) {
  const controller = typeof AbortController !== "undefined" ? new AbortController() : null;
  const timer = controller && setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const res = await fetchImpl(url, { signal: controller?.signal, headers: { Accept: "application/json" } });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } finally {
    if (timer) clearTimeout(timer);
  }
}

/**
 * Get exchange rates (USD base): fresh cache first, then each provider in turn, then a stale
 * cache. Resolves to null when nothing is available; it never throws, so pricing never breaks.
 */
export async function loadRates({ providers = RATE_PROVIDERS, fetchImpl = globalThis.fetch, now = Date.now() } = {}) {
  const cached = readCache(now);
  if (cached?.fresh) return cached;

  for (const p of providers) {
    try {
      const parsed = p.parse(await fetchJson(p.url, fetchImpl));
      const rates = sanitiseRates(parsed?.rates);
      if (rates) {
        const entry = { rates, updatedAt: parsed.updatedAt, provider: p.id, fetchedAt: now };
        writeCache(entry);
        return { ...entry, fresh: true };
      }
    } catch {
      /* try the next provider */
    }
  }
  return cached ?? null;
}

export const providerInfo = (id) => RATE_PROVIDERS.find((p) => p.id === id);
