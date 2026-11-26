// Instant answers for the chat widget when the AI assistant isn't available (no API key on the
// server, the server is waking up, or it's busy). Answers are built from the same data the pages
// use, so prices and scope can't drift. Site paths in answers (/pricing etc.) render as links.
import { aiDefinitions, plans, planFaqs, REGULATED_SERVICES_NOTICE, SHARED_SCOPE_STATEMENT } from "../data/plans";
import { solutions } from "../data/solutions";
import { segments } from "../data/segments";
import { contactInfo } from "../data/siteContent";

const priced = plans.filter((p) => p.annualPrice);
const custom = plans.find((p) => p.id === "custom");
const solution = (slug) => solutions.find((s) => s.slug === slug);
const faq = (start) => planFaqs.find((f) => f.q.startsWith(start))?.a ?? "";
const REVIEW = "If you'd like a recommendation for your business, you can book a free review at /book-business-systems-review.";

const solutionAnswer = (slug) => {
  const s = solution(slug);
  return `${s.name}: ${s.outcome}\n\nWhat we handle each month includes:\n${s.recurring
    .slice(0, 3)
    .map((r) => `• ${r}`)
    .join("\n")}\n\n${s.boundaries[0]}\n\nMore at /solutions/${s.slug}.`;
};

/**
 * Each intent: keywords (single words or phrases) and the answer it gives. Ties go to the earlier
 * intent, so specific topics (cancellation, data, hours) sit before the general pricing one.
 */
const INTENTS = [
  {
    id: "regulated",
    keywords: ["gst", "itr", "tax", "income tax", "file", "filing", "returns", "audit", "accountant", "ca", "cs", "lawyer", "legal", "udyam", "registration", "register", "licence", "license", "compliance", "roc"],
    answer: () =>
      `We coordinate the operational side of compliance: document checklists, deadline tracking and working with your CA, CS or lawyer (or helping you find one). We don't file returns or registrations ourselves.\n\n${REGULATED_SERVICES_NOTICE}\n\nMore at /solutions/business-launch-compliance-coordination.`,
  },
  {
    id: "international",
    keywords: ["international", "outside india", "abroad", "overseas", "global", "worldwide", "usa", "us", "uk", "uae", "dubai", "canada", "australia", "europe", "singapore", "foreign", "time zone", "timezone"],
    answer: () => `${faq("Do you work with businesses outside India")}\n\nSee /pricing (switch to $ USD).`,
  },
  { id: "cancel", keywords: ["cancel", "cancellation", "switch", "change plan", "upgrade", "downgrade", "contract", "notice", "lock-in"], answer: () => `${faq("Can we switch")}\n\nSee /pricing.` },
  { id: "data", keywords: ["data", "ownership", "own", "privacy", "accounts", "access"], answer: () => `${faq("Who owns")} Our privacy policy is at /privacy.` },
  { id: "hours", keywords: ["shared hours", "hours", "capacity", "allowance"], answer: () => `${faq("How do the shared hours")}\n\nSee /pricing.` },
  {
    id: "pricing",
    keywords: ["price", "prices", "pricing", "cost", "costs", "how much", "plan", "plans", "fee", "fees", "charge", "charges", "budget", "rupees", "₹", "$", "usd", "dollar", "dollars", "monthly", "subscription", "package", "packages", "rate"],
    answer: () =>
      `Our plans (per business entity; India in ₹ excluding GST, international in $ excluding applicable taxes; third-party charges extra):\n${priced
        .map((p) => `• ${p.name}: ${p.monthlyPrice}/month or ${p.annualPrice}/year (international: ${p.usd.monthlyPrice}/month or ${p.usd.annualPrice}/year)`)
        .join("\n")}\n• ${custom.name}: from ₹30,000 or $599/month, annual price quoted after discovery\n\nAnnual plans are 12 months for the price of 10, paid upfront. Every plan covers all six areas; they differ by capacity (shared hours, users, response time and AI allowance). Compare them at /pricing. ${REVIEW}`,
  },
  {
    id: "annual",
    keywords: ["annual", "yearly", "year", "discount", "upfront"],
    answer: () => `${faq("How does annual")}\n\nSee /pricing.`,
  },
  {
    id: "scope",
    keywords: ["included", "include", "scope", "services", "service", "offer", "what do you do", "what does devtreez do", "help with", "cover", "covers"],
    answer: () =>
      `We're a managed business-systems partner for growing SMEs in India and worldwide. One plan covers six areas:\n${solutions
        .map((s) => `• ${s.name}`)
        .join("\n")}\n\n${SHARED_SCOPE_STATEMENT}\n\nSee /solutions.`,
  },
  {
    id: "separate",
    keywords: ["extra", "separately", "not included", "hidden", "additional", "excluded", "ad spend", "hosting", "licences"],
    answer: () =>
      `Always quoted separately or passed through: government fees, CA/CS/lawyer fees, statutory filings, ad spend, domains, hosting and software licences, hardware, travel, new websites/apps/custom software, major redesigns, complex migrations, premium integrations and work beyond your plan's capacity. Nothing extra starts without your written approval. Details at /pricing.`,
  },
  { id: "it", keywords: ["email", "domain", "it support", "it services", "managed it", "google workspace", "workspace", "microsoft", "365", "outlook", "laptop", "backup", "security", "cloud", "password"], answer: () => solutionAnswer("managed-it-business-email") },
  { id: "crm", keywords: ["crm", "sales", "lead", "leads", "follow-up", "followup", "follow up", "pipeline", "zoho", "hubspot", "quotation", "invoice", "billing", "tally", "operations", "erp"], answer: () => solutionAnswer("crm-operations") },
  { id: "growth", keywords: ["marketing", "seo", "google business", "social", "instagram", "facebook", "ads", "advertising", "growth", "visibility", "reviews"], answer: () => solutionAnswer("digital-growth") },
  {
    id: "ai",
    keywords: ["ai", "automation", "automate", "chatbot", "bot", "gpt", "artificial intelligence", "workflow", "workflows"],
    answer: () =>
      `Every plan includes practical AI automation with a person in control: Essential has 1 starter workflow and up to 100 AI actions a month, Growth up to 2 workflows and 500 actions, Business Pro up to 4 workflows plus a basic knowledge/lead assistant and 2,000 actions.\n\n${aiDefinitions.action} ${aiDefinitions.limits}\n\nMore at /solutions/ai-automation.`,
  },
  { id: "software", keywords: ["website", "app", "apps", "software", "custom", "integration", "integrations", "portal", "develop", "development", "build", "mobile", "migration", "ecommerce", "e-commerce", "store"], answer: () => solutionAnswer("custom-software-integrations") },
  {
    id: "process",
    keywords: ["how it works", "process", "start", "get started", "onboarding", "steps", "begin", "timeline", "how long"],
    answer: () =>
      `How it works: Assess (a free Business Systems Review) → Prioritise (an agreed plan with owners) → Set up / coordinate → Manage (one service desk, every task tracked) → Review and improve each month or quarter.\n\nSee /how-it-works. The first step is a free review: /book-business-systems-review.`,
  },
  {
    id: "book",
    keywords: ["book", "booking", "review", "call", "meeting", "consultation", "demo", "appointment", "talk", "schedule", "free"],
    answer: () =>
      `The best first step is a free 30-minute Business Systems Review by video or phone. Tell us a few times that suit you at /book-business-systems-review and we'll confirm within one business day.`,
  },
  {
    id: "contact",
    keywords: ["contact", "phone", "number", "whatsapp", "address", "office", "location", "where", "reach", "speak", "human", "person", "team"],
    answer: () =>
      `You can reach the team on ${contactInfo.phone} or ${contactInfo.email} (Monday to Friday, 10:00–18:00 IST). We're based in ${contactInfo.address}. You can also send details at /contact and we'll reply within one business day.`,
  },
  {
    id: "who",
    keywords: ["who", "industries", "industry", "manufacturer", "manufacturing", "distributor", "wholesale", "retail", "shop", "startup", "small business", "sme", "smes", "founder"],
    answer: () => `We work with founders and growing SMEs in India and worldwide, remotely across time zones, including ${segments.map((s) => s.name.toLowerCase()).join(", ")}. See /who-we-help.`,
  },
  {
    id: "greeting",
    keywords: ["hi", "hello", "hey", "namaste", "good morning", "good evening"],
    answer: () => `Hello! Ask me about our plans and prices, what's included, compliance coordination, AI automation, or how to book a free review.`,
  },
  { id: "thanks", keywords: ["thanks", "thank you", "great", "ok", "okay", "cool"], answer: () => `You're welcome. ${REVIEW}` },
];

const FALLBACK = `I don't have a ready answer for that. Our team can help directly: send details at /contact or book a free review at /book-business-systems-review. You can also call ${contactInfo.phone}.`;

const normalise = (s) => ` ${s.toLowerCase().replace(/[^a-z0-9₹+\- ]+/g, " ").replace(/\s+/g, " ")} `;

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
