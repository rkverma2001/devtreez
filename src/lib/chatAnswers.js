// Instant answers for the chat widget when the AI assistant isn't available (no API key on the
// server, the server is waking up, or it's busy). Answers are built from the same data the pages
// use, so prices and scope can't drift. Site paths in answers (/pricing etc.) render as links.
// Global prices are canonical USD starting prices; India plans are INR.
import { plans, REGULATED_SERVICES_NOTICE } from "../data/plans";
import { getService, serviceCategories, tiers } from "../data/globalServices";
import { globalFaqs, pricingFaqs } from "../data/globalContent";
import { industries } from "../data/industries";
import { contactInfo } from "../data/siteContent";

const usd = (n) => `$${n.toLocaleString("en-US")}`;
const fromPrice = (t) => `${usd(t.basePrice)}${t.plus ? "+" : ""}${t.unit ?? ""}`;
const faq = (list, start) => list.find((f) => f.q.startsWith(start))?.a ?? "";
const CONSULT = "You can book a free consultation at /book-consultation.";

const serviceAnswer = (slug) => {
  const s = getService(slug);
  const prices = s.tiers.map((id) => `• ${tiers[id].name}: from ${fromPrice(tiers[id])}`).join("\n");
  return `${s.name}: ${s.intro}\n\nStarting prices (USD, final price confirmed in a quotation):\n${prices}\n\nMore at /services/${s.slug}. ${CONSULT}`;
};

/**
 * Each intent: keywords (single words or phrases) and the answer it gives. Ties go to the earlier
 * intent, so specific topics sit before general ones.
 */
const INTENTS = [
  {
    id: "regulated",
    keywords: ["gst", "itr", "income tax", "filing", "returns", "audit", "accountant", "ca", "cs", "lawyer", "udyam", "registration", "roc", "compliance"],
    answer: () =>
      `For businesses in India, Devtreez India coordinates the operational side of compliance: document checklists, deadline tracking and working with your CA, CS or lawyer. We don't file returns or registrations ourselves.\n\n${REGULATED_SERVICES_NOTICE}\n\nMore at /solutions/business-launch-compliance-coordination.`,
  },
  {
    id: "india",
    keywords: ["india plan", "india plans", "indian", "inr", "rupees", "rupee", "₹", "subscription", "monthly plan", "sme", "smes"],
    answer: () =>
      `Devtreez India offers monthly business-systems plans for Indian SMEs, in INR (excluding GST):\n${plans
        .filter((p) => p.annualPrice)
        .map((p) => `• ${p.name}: ${p.monthlyPrice}/month or ${p.annualPrice}/year`)
        .join("\n")}\n• Custom: from ₹30,000/month\n\nAnnual plans are 12 months for the price of 10. Details at /india/plans, or request a free review at /book-business-systems-review.`,
  },
  {
    id: "currency",
    keywords: ["currency", "convert", "conversion", "exchange rate", "gbp", "eur", "euro", "pound", "aed", "dirham", "cad", "aud", "sgd", "yen", "jpy", "sar", "chf", "nzd"],
    answer: () => `${faq(globalFaqs, "Can I see prices in my currency")}\n\n${faq(pricingFaqs, "Which currency will I be billed in")}`,
  },
  { id: "cancel", keywords: ["cancel", "cancellation", "contract", "notice", "lock-in", "terms"], answer: () => `Terms, notice periods and cancellation are set out in your proposal or service agreement before you sign. ${CONSULT}` },
  { id: "data", keywords: ["ownership", "own the code", "who owns", "ip", "intellectual property", "source code"], answer: () => faq(globalFaqs, "Who owns") },
  {
    id: "ai-agent",
    keywords: ["agent", "agents", "voice agent", "voice", "rag", "knowledge base", "chatbot", "copilot", "support agent"],
    answer: () => serviceAnswer("ai-agent-development"),
  },
  {
    id: "ai",
    keywords: ["ai", "automation", "automate", "workflow", "workflows", "whatsapp", "n8n", "zapier", "make.com", "document processing", "artificial intelligence"],
    answer: () => serviceAnswer("ai-automation"),
  },
  { id: "ecommerce", keywords: ["ecommerce", "e-commerce", "online store", "shop", "shopify", "woocommerce", "store", "checkout"], answer: () => serviceAnswer("ecommerce-development") },
  { id: "crm", keywords: ["crm", "pipeline", "sales system", "leads", "lead management", "hubspot", "zoho", "salesforce"], answer: () => serviceAnswer("crm-development") },
  { id: "saas", keywords: ["saas", "mvp", "startup product", "subscription product", "platform"], answer: () => serviceAnswer("saas-development") },
  { id: "mobile", keywords: ["mobile", "app", "apps", "android", "ios", "iphone", "flutter", "react native"], answer: () => serviceAnswer("mobile-app-development") },
  { id: "software", keywords: ["software", "custom", "erp", "inventory", "portal", "dashboard", "admin panel", "api", "integration", "integrations"], answer: () => serviceAnswer("custom-software-development") },
  { id: "marketing", keywords: ["marketing", "seo", "google ads", "meta ads", "ads", "advertising", "social media", "traffic", "ranking"], answer: () => serviceAnswer("digital-marketing-seo") },
  { id: "managed", keywords: ["managed it", "it support", "email", "google workspace", "microsoft 365", "office 365", "domain", "maintenance", "support", "security", "cloud"], answer: () => serviceAnswer("managed-it-services") },
  { id: "website", keywords: ["website", "web site", "landing page", "redesign", "web development", "wordpress"], answer: () => serviceAnswer("website-development") },
  {
    id: "pricing",
    keywords: ["price", "prices", "pricing", "cost", "costs", "how much", "budget", "quote", "quotation", "$", "usd", "dollar", "dollars", "rate", "rates", "fee", "fees", "cheap", "expensive"],
    answer: () =>
      `Indicative starting prices (USD; final pricing depends on scope and is confirmed in a written quotation):\n${serviceCategories
        .map((c) => `• ${c.name}: from ${fromPrice(tiers[c.tiers[0]])}`)
        .join("\n")}\n\nThird-party costs (hosting, licences, AI usage, ad spend) and taxes are extra. You can view prices in 12 currencies at /pricing. ${CONSULT}`,
  },
  {
    id: "scope",
    keywords: ["services", "service", "what do you do", "what does devtreez do", "offer", "help with", "capabilities"],
    answer: () =>
      `Devtreez helps businesses build digital products, automate operations with AI and scale through software. Our services:\n${serviceCategories
        .map((c) => `• ${c.name}`)
        .join("\n")}\n\nSee /services, or /india for monthly business-systems plans for Indian SMEs.`,
  },
  {
    id: "process",
    keywords: ["how it works", "process", "start", "get started", "onboarding", "steps", "timeline", "how long", "methodology"],
    answer: () =>
      `How we work: Discover (free consultation) → Plan (written proposal with scope, price and timeline) → Build (milestones with demos) → Launch (testing, deployment, handover) → Support (warranty, then optional monthly care). ${CONSULT}`,
  },
  {
    id: "book",
    keywords: ["book", "booking", "consultation", "call", "meeting", "demo", "appointment", "talk", "schedule"],
    answer: () => `Book a free 20–30 minute video consultation at /book-consultation. We schedule it in your time zone and confirm by email.`,
  },
  {
    id: "international",
    keywords: ["international", "outside india", "abroad", "overseas", "worldwide", "usa", "united states", "uk", "united kingdom", "uae", "dubai", "canada", "australia", "europe", "singapore", "time zone", "timezone", "remote"],
    answer: () => `${faq(globalFaqs, "Where is Devtreez based")}\n\n${faq(globalFaqs, "How do you work with clients in other time zones")}`,
  },
  {
    id: "contact",
    keywords: ["contact", "phone", "number", "address", "office", "location", "where", "reach", "speak", "human", "person", "team", "email you"],
    answer: () =>
      `You can reach the team on ${contactInfo.phone} or ${contactInfo.email} (Monday to Friday, 10:00–18:00 IST). We're based in ${contactInfo.address} and work with clients worldwide. Send project details at /contact and we'll reply within one business day.`,
  },
  {
    id: "industries",
    keywords: ["industry", "industries", "real estate", "education", "edtech", "healthcare", "clinic", "retail", "logistics", "recruitment", "staffing", "consulting", "finance", "professional services"],
    answer: () => `We build software and automation for ${industries.map((i) => i.name.toLowerCase()).join(", ")}. See /industries.`,
  },
  {
    id: "greeting",
    keywords: ["hi", "hello", "hey", "namaste", "good morning", "good evening"],
    answer: () => `Hello! Ask me about our services and starting prices, AI automation, custom software, apps, how we work with international clients, or our India plans.`,
  },
  { id: "thanks", keywords: ["thanks", "thank you", "great", "ok", "okay", "cool"], answer: () => `You're welcome. ${CONSULT}` },
];

const FALLBACK = `I don't have a ready answer for that. Our team can help directly: send details at /contact or book a free consultation at /book-consultation. You can also email ${contactInfo.email}.`;

const normalise = (s) => ` ${s.toLowerCase().replace(/[^a-z0-9₹$+.\- ]+/g, " ").replace(/\s+/g, " ")} `;

/** Pick the best instant answer for a question. Exported for tests. */
export function answerLocally(question) {
  const q = normalise(question);
  let best = null;
  for (const intent of INTENTS) {
    let score = 0;
    for (const k of intent.keywords) {
      const key = normalise(k);
      if (q.includes(key)) score += key.trim().includes(" ") ? 2 : 1; // phrases count double
    }
    if (score > 0 && (!best || score > best.score)) best = { intent, score };
  }
  return best ? { id: best.intent.id, text: best.intent.answer() } : { id: "fallback", text: FALLBACK };
}
