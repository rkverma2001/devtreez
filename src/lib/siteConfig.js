import { useEffect, useState } from "react";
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
