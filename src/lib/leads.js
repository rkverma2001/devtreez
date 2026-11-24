import { API_URL, ApiError } from "./api";
import { getAttribution } from "./attribution";
import { getDb } from "./firebaseApp";

// Where enquiries go. Every configured channel receives each lead in parallel; a submission
// succeeds when at least one channel accepts it, so one outage never loses an enquiry.
//   VITE_WEB3FORMS_KEY      -> email to the inbox registered with Web3Forms (hello@devtreez.com)
//   VITE_FIRESTORE_LEADS    -> "true": saved in Firebase Firestore (collection "leads")
//   VITE_API_URL            -> the Devtreez API (POST {API}/api/leads), when it is deployed
//   VITE_LEAD_WEBHOOK_URL   -> any HTTPS endpoint accepting a JSON POST
// All of these are public values. Personal data only ever travels in POST bodies, never in URLs.
const env = import.meta.env;
const web3formsKey = env.VITE_WEB3FORMS_KEY;
const firestoreOn = env.VITE_FIRESTORE_LEADS === "true";
const apiUrl = env.VITE_API_URL || (env.DEV && !web3formsKey && !firestoreOn ? API_URL : "");
const webhookUrl = env.VITE_LEAD_WEBHOOK_URL;

const SOURCE_LABEL = { contact: "Contact page", home: "Home page", "review-request": "Review request", chat: "Chat" };
const REPLY_LABEL = { email: "Email", phone: "Phone call", whatsapp: "WhatsApp" };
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

/** Email via Web3Forms. Field names become the labels in the email. */
export function web3formsChannel(accessKey) {
  return {
    name: "email",
    async send(lead, { fetchImpl, signal }) {
      const a = lead.attribution ?? {};
      const isReview = lead.source === "review-request";
      const body = clean({
        access_key: accessKey,
        subject: `${isReview ? "Review request" : lead.source === "chat" ? "Chat message" : "New enquiry"}: ${lead.name}${lead.company ? `, ${lead.company}` : ""}`,
        from_name: "Devtreez website",
        replyto: lead.email,
        botcheck: false,
        Name: lead.name,
        Email: lead.email,
        "Phone / WhatsApp": lead.phone,
        Company: lead.company,
        City: lead.city,
        "Business type": lead.businessType,
        "Team size": lead.teamSize,
        Needs: (lead.needs ?? []).map((n) => NEED_LABEL[n] ?? n).join(", "),
        "Current tools": lead.currentTools,
        "Plan interest": lead.planInterest,
        "Preferred times (IST)": lead.preferredTimes,
        "Reply by": REPLY_LABEL[lead.preferredReply],
        Message: lead.message,
        Form: [SOURCE_LABEL[lead.source] ?? lead.source, lead.page].filter(Boolean).join(" on "),
        Campaign: [a.utm_source, a.utm_medium, a.utm_campaign].filter(Boolean).join(" / "),
        "Landing page": a.landingPage,
        Referrer: a.referrer,
        Consent: lead.consent ? "Yes, agreed to the privacy policy" : undefined,
      });
      const { res, data } = await postJson("https://api.web3forms.com/submit", body, fetchImpl, signal);
      if (!res.ok || data.success === false) throw new Error(data.body?.message ?? data.message ?? `Email service error ${res.status}`);
    },
  };
}

const LEAD_FIELDS = ["name", "email", "phone", "company", "city", "businessType", "teamSize", "needs", "currentTools", "planInterest", "preferredReply", "preferredTimes", "message", "consent", "source", "formId", "page"];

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
    web3formsKey && web3formsChannel(web3formsKey),
    firestoreOn && firestoreChannel(),
    apiUrl && httpChannel(`${apiUrl.replace(/\/$/, "")}/api/leads`, "api"),
    webhookUrl && httpChannel(webhookUrl, "webhook"),
  ].filter(Boolean);
}

export const leadsEnabled = configuredChannels().length > 0;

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

  // Generous timeout: a sleeping free-tier API can take up to a minute to wake.
  const controller = typeof AbortController !== "undefined" ? new AbortController() : null;
  const timer = controller && setTimeout(() => controller.abort(), 90_000);
  try {
    const results = await Promise.allSettled(channels.map((c) => c.send(lead, { fetchImpl, signal: controller?.signal })));
    const delivered = channels.filter((_, i) => results[i].status === "fulfilled").map((c) => c.name);
    if (delivered.length) return { delivered };

    const errors = results.map((r) => r.reason);
    const validation = errors.find((e) => e instanceof ApiError && e.status === 400 && Object.keys(e.fields).length);
    if (validation) throw validation;
    console.error("Lead delivery failed on every channel:", errors);
    throw new ApiError("We couldn’t send your message. Please check your connection and try again, or email or call us.");
  } finally {
    if (timer) clearTimeout(timer);
  }
}
