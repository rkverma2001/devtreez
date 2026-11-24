// Client for the devtreez backend (Devtreez/backend).
// Set VITE_API_URL at build time (e.g. https://api.devtreez.com). In development it defaults to the local API.
const configuredUrl = import.meta.env.VITE_API_URL;
export const API_URL = (configuredUrl ?? "http://localhost:5000").replace(/\/$/, "");

/**
 * Whether the Devtreez API is available (live slot booking, chat). Production builds without
 * VITE_API_URL hide the chat; leads can still be sent to VITE_LEAD_WEBHOOK_URL (see lib/leads.js).
 */
export const apiEnabled = Boolean(configuredUrl) || import.meta.env.DEV;

export class ApiError extends Error {
  constructor(message, { status, fields } = {}) {
    super(message);
    this.status = status;
    this.fields = fields ?? {};
  }
}

async function request(method, path, body, headers = {}) {
  let res;
  try {
    res = await fetch(`${API_URL}${path}`, {
      method,
      headers: { ...(body && { "Content-Type": "application/json" }), ...headers },
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new ApiError("We couldn't reach our server. Please check your connection and try again.");
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new ApiError(data.error ?? "Something went wrong. Please try again.", { status: res.status, fields: data.fields });
  return data;
}

// `headers` adds request headers, e.g. Idempotency-Key for checkout or X-Order-Token for an order.
export const api = {
  get: (path, { headers } = {}) => request("GET", path, undefined, headers),
  post: (path, body, { headers } = {}) => request("POST", path, body, headers),
};
