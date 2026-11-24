// First-touch attribution for leads: UTM parameters, landing page and referrer are kept in
// sessionStorage and sent inside the POST body of a lead. They are never added to URLs.

const KEY = "dtz-attribution";
const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"];

const clip = (v) => (typeof v === "string" ? v.slice(0, 300) : undefined);

export function captureAttribution() {
  if (typeof window === "undefined") return;
  try {
    if (sessionStorage.getItem(KEY)) return;
    const params = new URLSearchParams(window.location.search);
    const data = { landingPage: clip(window.location.pathname), referrer: clip(document.referrer || "") };
    for (const k of UTM_KEYS) if (params.get(k)) data[k] = clip(params.get(k));
    sessionStorage.setItem(KEY, JSON.stringify(data));
  } catch {
    /* storage unavailable: leads are still sent, just without attribution */
  }
}

export function getAttribution() {
  if (typeof window === "undefined") return {};
  try {
    return JSON.parse(sessionStorage.getItem(KEY)) ?? {};
  } catch {
    return {};
  }
}
