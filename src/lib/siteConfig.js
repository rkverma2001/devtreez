import { useEffect, useState, useSyncExternalStore } from "react";
import { CURRENCY_CODES } from "./currency/currencies";
import { API_URL, apiEnabled } from "./api";

// Feature switches from the API (GET /api/config), fetched once per page load.
// The request also wakes the free-tier API server early, so a form submitted a minute
// later doesn't wait for a cold start.
let pending;
export function loadSiteConfig() {
  if (!apiEnabled) return Promise.resolve({ chat: false, leads: false });
  pending ??= fetch(`${API_URL}/api/config`)
    .then((r) => (r.ok ? r.json() : { chat: false }))
    .catch(() => ({ chat: false }));
  return pending;
}

/** Site config after hydration; `null` until loaded. Waits for the browser to be idle first. */
export function useSiteConfig() {
  const [config, setConfig] = useState(null);
  useEffect(() => {
    let alive = true;
    const start = () => loadSiteConfig().then((c) => alive && setConfig(c));
    const id = "requestIdleCallback" in window ? window.requestIdleCallback(start, { timeout: 2500 }) : window.setTimeout(start, 1500);
    return () => {
      alive = false;
      if ("cancelIdleCallback" in window) window.cancelIdleCallback(id);
      else window.clearTimeout(id);
    };
  }, []);
  return config;
}

// ---------------------------------------------------------------------------
// Admin-editable pricing and display settings (Firestore document `config/site`).
// Pre-rendered pages use the built-in defaults; after hydration a validated override, if one
// exists, is applied. Only admins can write the document (see firestore.rules); visitors read it.
// Shape:
//   { global: { tiers: { [tierId]: { basePrice: number } }, featuredServices: [slug] },
//     india: { plans: { [planId]: { monthlyPrice: "₹4,999", annualPrice: "₹49,990" } } },
//     currency: { default: "USD", supported: ["USD", "INR", ...] }, updatedAt, updatedBy }
// ---------------------------------------------------------------------------

const remoteConfigOn = import.meta.env.VITE_FIRESTORE_CONFIG === "true";
let remote = null;
let remoteRequested = false;
const remoteListeners = new Set();

/** Keep only well-formed values from the stored config. Exported for tests and the admin page. */
export function sanitiseSiteConfig(raw) {
  const out = { tiers: {}, plans: {}, featuredServices: null, currency: null };
  if (!raw || typeof raw !== "object") return out;
  for (const [id, t] of Object.entries(raw.global?.tiers ?? {})) {
    const n = Number(t?.basePrice);
    if (Number.isFinite(n) && n > 0 && n < 1_000_000) out.tiers[id] = { basePrice: Math.round(n) };
  }
  const priceText = (v) => typeof v === "string" && /^(from )?₹[\d,]+$/i.test(v.trim()) ? v.trim() : undefined;
  for (const [id, p] of Object.entries(raw.india?.plans ?? {})) {
    const monthlyPrice = priceText(p?.monthlyPrice);
    const annualPrice = priceText(p?.annualPrice);
    if (monthlyPrice || annualPrice) out.plans[id] = { ...(monthlyPrice && { monthlyPrice }), ...(annualPrice && { annualPrice }) };
  }
  if (Array.isArray(raw.global?.featuredServices)) out.featuredServices = raw.global.featuredServices.filter((s) => typeof s === "string").slice(0, 12);
  const supported = Array.isArray(raw.currency?.supported) ? raw.currency.supported.filter((c) => CURRENCY_CODES.includes(c)) : null;
  const def = CURRENCY_CODES.includes(raw.currency?.default) ? raw.currency.default : null;
  if (supported?.length || def) out.currency = { supported: supported?.length ? [...new Set(["USD", ...supported])] : null, default: def };
  return out;
}

async function loadRemoteConfig() {
  const [{ getDb }, { doc, getDoc }] = await Promise.all([import("./firebaseApp"), import("firebase/firestore/lite")]);
  const snap = await getDoc(doc(await getDb(), "config", "site"));
  return sanitiseSiteConfig(snap.exists() ? snap.data() : null);
}

function requestRemoteConfig() {
  if (remoteRequested || !remoteConfigOn || typeof window === "undefined") return;
  remoteRequested = true;
  const start = () =>
    loadRemoteConfig()
      .then((c) => {
        remote = c;
        remoteListeners.forEach((l) => l());
      })
      .catch(() => {
        /* keep the built-in defaults */
      });
  if ("requestIdleCallback" in window) window.requestIdleCallback(start, { timeout: 2000 });
  else setTimeout(start, 800);
}

const subscribeRemote = (fn) => {
  requestRemoteConfig();
  remoteListeners.add(fn);
  return () => remoteListeners.delete(fn);
};

/** The sanitised admin config, or null (defaults) before it loads / when none exists. */
export const useRemoteConfig = () => useSyncExternalStore(subscribeRemote, () => remote, () => null);

/** Global tier overrides keyed by tier id: { basePrice }. */
export function useTierOverrides() {
  return useRemoteConfig()?.tiers ?? {};
}

/** India plans with any admin price overrides applied. */
export function useIndiaPlans(defaultPlans) {
  const overrides = useRemoteConfig()?.plans;
  if (!overrides || !Object.keys(overrides).length) return defaultPlans;
  return defaultPlans.map((p) => (overrides[p.id] ? { ...p, ...overrides[p.id] } : p));
}

/** Test helper. */
export function __setRemoteConfig(c) {
  remote = c;
  remoteListeners.forEach((l) => l());
}
