import { API_URL, ApiError } from "./api";
import { getAttribution } from "./attribution";
import { getDb } from "./firebaseApp";

// Where enquiries go. Every configured channel receives each lead in parallel; a submission
// succeeds when at least one channel accepts it, so one outage never loses an enquiry.
//   VITE_FORMSUBMIT_TO      -> email via FormSubmit to this inbox (or its FormSubmit alias)
//   VITE_WEB3FORMS_KEY      -> email to the inbox registered with Web3Forms (alternative)
//   VITE_FIRESTORE_LEADS    -> "true": saved in Firebase Firestore (collection "leads")
//   VITE_API_URL            -> the Devtreez API (POST {API}/api/leads), when it is deployed
//   VITE_LEAD_WEBHOOK_URL   -> any HTTPS endpoint accepting a JSON POST
// All of these are public values. Personal data only ever travels in POST bodies, never in URLs.
const env = import.meta.env;
const formsubmitTo = env.VITE_FORMSUBMIT_TO;
const web3formsKey = env.VITE_WEB3FORMS_KEY;
const firestoreOn = env.VITE_FIRESTORE_LEADS === "true";
const apiUrl = env.VITE_API_URL || (env.DEV && !formsubmitTo && !web3formsKey && !firestoreOn ? API_URL : "");
const webhookUrl = env.VITE_LEAD_WEBHOOK_URL;

const SOURCE_LABEL = { contact: "Contact page", home: "Home page", "review-request": "Review request (India)", consultation: "Consultation request", chat: "Chat" };
const REPLY_LABEL = { email: "Email", phone: "Phone call", whatsapp: "WhatsApp", video: "Video call" };
const NEED_LABEL = {
  "business-launch-compliance-coordination": "Launch & compliance coordination",
  "managed-it-business-email": "Managed IT & business email",
  "crm-operations": "CRM, sales & operations",
  "digital-growth": "Digital presence & growth",
  "ai-automation": "AI automation & assistants",
  "custom-software-integrations": "Custom software & integrations",
};

const clean = (o) => Object.fromEntries(Object.entries(o).filter(([, v]) => v !== undefined && v !== null && v !== "" && !(Array.isArray(v) && !v.length)));

async function postJson(url, body, fetchImpl, signal) {
  const res = await fetchImpl(url, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify(body),
    signal,
  });
  const data = await res.json().catch(() => ({}));
  return { res, data };
}

/** Subject line and readable fields for an enquiry email. Keys become the labels in the email. */
export function emailContent(lead) {
  const a = lead.attribution ?? {};
  const kind = { "review-request": "India review request", consultation: "Consultation request", chat: "Chat message" }[lead.source] ?? (lead.service ? `New project enquiry (${lead.service})` : "New enquiry");
  return {
    subject: `${kind}: ${String(lead.name).trim()}${lead.company ? `, ${String(lead.company).trim()}` : ""}`,
    fields: clean({
      Name: lead.name,
      Email: lead.email,
      "Phone / WhatsApp": lead.phone,
      Company: lead.company,
      Country: lead.country,
      Website: lead.websiteUrl,
      Service: lead.service,
      Budget: lead.budget,
      Timeline: lead.timeline,
      "Time zone": lead.timezone,
      City: lead.city,
      "Business type": lead.businessType,
      "Team size": lead.teamSize,
      Needs: (lead.needs ?? []).map((n) => NEED_LABEL[n] ?? n).join(", "),
      "Current tools": lead.currentTools,
      "Plan interest": lead.planInterest,
      [lead.source === "consultation" ? "Preferred times" : "Preferred times (IST)"]: lead.preferredTimes,
      "Reply by": REPLY_LABEL[lead.preferredReply],
      Message: lead.message,
      Form: [SOURCE_LABEL[lead.source] ?? lead.source, lead.page].filter(Boolean).join(" on "),
      Campaign: [a.utm_source, a.utm_medium, a.utm_campaign].filter(Boolean).join(" / "),
      "Landing page": a.landingPage,
      Referrer: a.referrer,
      Consent: lead.consent ? "Yes, agreed to the privacy policy" : undefined,
    }),
  };
}

/** Email via Web3Forms (needs an access key from web3forms.com). */
export function web3formsChannel(accessKey) {
  return {
    name: "email",
    async send(lead, { fetchImpl, signal }) {
      const { subject, fields } = emailContent(lead);
      const body = { access_key: accessKey, subject, from_name: "Devtreez website", replyto: lead.email, botcheck: false, ...fields };
      const { res, data } = await postJson("https://api.web3forms.com/submit", body, fetchImpl, signal);
      if (!res.ok || data.success === false) throw new Error(data.body?.message ?? data.message ?? `Email service error ${res.status}`);
    },
  };
}

/**
 * Email via FormSubmit (no sign-up: the first submission emails an activation link to the inbox;
 * submissions sent before activation are delivered once it is clicked). `target` is the inbox
 * address, or the random alias FormSubmit sends after activation.
 */
export function formsubmitChannel(target) {
  return {
    name: "email",
    async send(lead, { fetchImpl, signal }) {
      const { subject, fields } = emailContent(lead);
      const body = {
        _subject: subject,
        _replyto: lead.email,
        _template: "table",
        _captcha: "false",
        // One fixed form identity, so every page and the chat share a single activation.
        _url: "https://www.devtreez.com/",
        ...fields,
      };
      const { res, data } = await postJson(`https://formsubmit.co/ajax/${encodeURIComponent(target)}`, body, fetchImpl, signal);
      if (!res.ok || data.success === false || data.success === "false") throw new Error(data.message ?? `Email service error ${res.status}`);
    },
  };
}

// Stored lead fields. International fields: country, websiteUrl (named so it can't clash with the
// "website" spam trap), service, budget + budgetCurrency, timeline, timezone. The project
// description is stored in `message`, like every other form.
const LEAD_FIELDS = [
  "name", "email", "phone", "company", "city", "businessType", "teamSize", "needs", "currentTools", "planInterest",
  "preferredReply", "preferredTimes", "message", "consent", "source", "formId", "page",
  "country", "websiteUrl", "service", "budget", "budgetCurrency", "timeline", "timezone",
];

/** Saved in Firestore. The shape matches firestore.rules exactly. */
export function firestoreChannel({ loadDb = getDb, loadFns = () => import("firebase/firestore/lite") } = {}) {
  return {
    name: "firestore",
    async send(lead) {
      const [db, { addDoc, collection, serverTimestamp }] = await Promise.all([loadDb(), loadFns()]);
      const doc = clean(Object.fromEntries(LEAD_FIELDS.map((k) => [k, typeof lead[k] === "string" ? lead[k].trim() : lead[k]])));
      const attribution = clean(lead.attribution ?? {});
      await addDoc(collection(db, "leads"), {
        ...doc,
        ...(Object.keys(attribution).length && { attribution }),
        status: "new",
        createdAt: serverTimestamp(),
      });
    },
  };
}

/** The Devtreez API or any JSON webhook. Server validation errors keep their field messages. */
export function httpChannel(url, name) {
  return {
    name,
    async send(lead, { fetchImpl, signal }) {
      const { res, data } = await postJson(url, lead, fetchImpl, signal);
      if (!res.ok) throw new ApiError(data.error ?? "Something went wrong. Please try again.", { status: res.status, fields: data.fields });
    },
  };
}

export function configuredChannels() {
  return [
    formsubmitTo && formsubmitChannel(formsubmitTo),
    web3formsKey && web3formsChannel(web3formsKey),
    firestoreOn && firestoreChannel(),
    apiUrl && httpChannel(`${apiUrl.replace(/\/$/, "")}/api/leads`, "api"),
    webhookUrl && httpChannel(webhookUrl, "webhook"),
  ].filter(Boolean);
}

export const leadsEnabled = configuredChannels().length > 0;

const GRACE_MS = 4000;

/**
 * Send a lead to every configured channel. Resolves with the channels that accepted it;
 * throws an ApiError (with server field errors when there are any) only if all of them failed.
 */
export async function submitLead(payload, { channels = configuredChannels(), fetchImpl = globalThis.fetch } = {}) {
  if (!channels.length) throw new ApiError("Online enquiries aren’t available right now. Please email or call us.", { status: 0 });

  const lead = {
    ...payload,
    attribution: getAttribution(),
    page: typeof window !== "undefined" ? window.location.pathname : undefined,
  };
  // Spam trap: a filled honeypot looks like success but is never sent anywhere.
  if (lead.website) return { delivered: [] };
  delete lead.website;

  // Generous per-request timeout: a sleeping free-tier API can take up to a minute to wake.
  const controller = typeof AbortController !== "undefined" ? new AbortController() : null;
  const timer = controller && setTimeout(() => controller.abort(), 90_000);
  const attempts = channels.map((c) => c.send(lead, { fetchImpl, signal: controller?.signal }).then(() => c.name));

  let first;
  try {
    // The visitor sees success as soon as ANY channel has the enquiry; a slow or unreachable
    // channel must never keep them waiting.
    first = await Promise.any(attempts);
  } catch (aggregate) {
    if (timer) clearTimeout(timer);
    const errors = aggregate.errors ?? [aggregate];
    const validation = errors.find((e) => e instanceof ApiError && e.status === 400 && Object.keys(e.fields).length);
    if (validation) throw validation;
    console.error("Lead delivery failed on every channel:", errors);
    throw new ApiError("We couldn’t send your message. Please check your connection and try again, or email or call us.");
  }

  // Give the other channels a short grace period so they usually finish before the page moves on;
  // anything still running carries on in the background (until the 90 s timeout).
  const all = await Promise.race([Promise.allSettled(attempts), new Promise((r) => setTimeout(() => r(null), GRACE_MS))]);
  if (all && timer) clearTimeout(timer);
  return { delivered: all ? all.filter((r) => r.status === "fulfilled").map((r) => r.value) : [first] };
}
