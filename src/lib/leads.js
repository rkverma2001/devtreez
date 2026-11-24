import { API_URL, ApiError } from "./api";
import { getAttribution } from "./attribution";

// Where leads are sent. Configure ONE of these at build time:
//   VITE_API_URL           -> the Devtreez API (POST {API}/api/leads, stored in MongoDB)
//   VITE_LEAD_WEBHOOK_URL  -> any HTTPS endpoint that accepts a JSON POST (CRM or automation webhook)
// Secrets never live in the browser: a webhook URL must be safe to expose (no tokens in it).
const apiUrl = import.meta.env.VITE_API_URL;
const webhookUrl = import.meta.env.VITE_LEAD_WEBHOOK_URL;

export const leadEndpoint = apiUrl ? `${API_URL}/api/leads` : webhookUrl || (import.meta.env.DEV ? `${API_URL}/api/leads` : null);

export const leadsEnabled = Boolean(leadEndpoint);

/**
 * Send a lead with POST and a JSON body. Personal data is only ever in the request body,
 * never in a URL. Throws ApiError with `fields` for server-side validation errors.
 */
export async function submitLead(payload, { endpoint = leadEndpoint, fetchImpl = globalThis.fetch } = {}) {
  if (!endpoint) throw new ApiError("Online enquiries aren’t available right now. Please email or call us.", { status: 0 });
  const body = {
    ...payload,
    attribution: getAttribution(),
    page: typeof window !== "undefined" ? window.location.pathname : undefined,
  };
  // Generous timeout: a free-tier API can take up to a minute to wake from sleep.
  const controller = typeof AbortController !== "undefined" ? new AbortController() : null;
  const timer = controller && setTimeout(() => controller.abort(), 90_000);
  let res;
  try {
    res = await fetchImpl(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(body),
      signal: controller?.signal,
    });
  } catch {
    throw new ApiError("We couldn’t reach our server. Please check your connection and try again.");
  } finally {
    if (timer) clearTimeout(timer);
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new ApiError(data.error ?? "Something went wrong. Please try again.", { status: res.status, fields: data.fields });
  return data;
}
