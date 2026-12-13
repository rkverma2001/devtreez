// Consent-aware GA4. gtag.js is loaded only after the visitor accepts analytics cookies.
// The measurement ID comes from VITE_GA_MEASUREMENT_ID (set in .env.production), so local
// development never sends data. Event parameters are whitelisted: no emails, phone numbers
// or form content ever reach analytics.

export const GA_ID = import.meta.env.VITE_GA_MEASUREMENT_ID || "";
const CONSENT_KEY = "dtz-analytics-consent"; // "granted" | "denied"
export const OPEN_CONSENT_EVENT = "dtz-open-consent";

/** Reopen the cookie banner (footer "Cookie settings"). */
export const openConsentSettings = () => window.dispatchEvent(new Event(OPEN_CONSENT_EVENT));

const ALLOWED_PARAMS = new Set([
  "plan",
  "billing",
  "currency",
  "market",
  "service",
  "industry",
  "cta",
  "solution",
  "form_id",
  "error_type",
  "method",
  "location",
  "demo",
  "page_path",
  "page_title",
  "page_location",
  "field_count",
]);

const isBrowser = typeof window !== "undefined";

export function getConsent() {
  if (!isBrowser) return null;
  try {
    return localStorage.getItem(CONSENT_KEY);
  } catch {
    return null;
  }
}

let loaded = false;

function loadGtag() {
  if (loaded || !GA_ID || !isBrowser) return;
  loaded = true;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    window.dataLayer.push(arguments);
  };
  window.gtag("js", new Date());
  // Page views are sent by trackPageView() after each route renders, so titles are correct.
  window.gtag("config", GA_ID, { send_page_view: false, anonymize_ip: true });
  const s = document.createElement("script");
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_ID)}`;
  document.head.appendChild(s);
}

export function setConsent(value) {
  if (!isBrowser) return;
  try {
    localStorage.setItem(CONSENT_KEY, value);
  } catch {
    /* storage unavailable: the choice applies to this page view only */
  }
  if (value === "granted") {
    loadGtag();
    trackPageView();
  } else if (window.gtag) {
    window.gtag("consent", "update", { analytics_storage: "denied" });
  }
  window.dispatchEvent(new Event("dtz-consent-change"));
}

/** Call once on app start: loads analytics if the visitor previously accepted. */
export function initAnalytics() {
  if (getConsent() === "granted") loadGtag();
}

const looksLikePii = (value) =>
  typeof value === "string" && (/@/.test(value) || /\d[\d\s-]{6,}\d/.test(value) || value.length > 120);

/** Keep only whitelisted, non-identifying parameters. Exported for tests. */
export function sanitizeParams(params = {}) {
  const out = {};
  for (const [key, value] of Object.entries(params)) {
    if (!ALLOWED_PARAMS.has(key)) continue;
    if (value === undefined || value === null || looksLikePii(value)) continue;
    out[key] = typeof value === "number" ? value : String(value);
  }
  return out;
}

export function track(event, params) {
  if (!isBrowser || getConsent() !== "granted" || !window.gtag) return;
  window.gtag("event", event, sanitizeParams(params));
}

export function trackPageView() {
  if (!isBrowser) return;
  track("page_view", {
    page_path: window.location.pathname,
    page_title: document.title,
    page_location: window.location.origin + window.location.pathname,
  });
}
