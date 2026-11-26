// Commercial source of truth for plans, scope boundaries and AI allowances.
// Prices are exact as approved by the business; do not derive or round them in components.

// Clients in India are billed in INR; international clients in US dollars.
export const CURRENCIES = {
  INR: { code: "INR", symbol: "₹", label: "₹ INR", taxNote: "excl. GST" },
  USD: { code: "USD", symbol: "$", label: "$ USD", taxNote: "excl. taxes" },
};

export const PRICING_BASIS = {
  INR: "Prices are in INR, per business entity, excluding GST and third-party charges unless stated otherwise. Annual price is 12 months for the price of 10 for equivalent fixed scope.",
  USD: "International prices are in US dollars, per business entity, excluding applicable taxes and third-party charges unless stated otherwise. Annual price is 12 months for the price of 10 for equivalent fixed scope.",
};

export const SHARED_SCOPE_STATEMENT =
  "All plans can request support across business setup coordination, IT, CRM/operations, marketing, software and AI. Your plan’s shared allowance is used across the work you choose each month. New builds, statutory filings, licences and specialist professional services are quoted separately.";

export const REGULATED_SERVICES_NOTICE =
  "Devtreez coordinates operational requirements and connects you with appropriate independent professionals where required. Regulated legal, tax, accounting, audit, company-secretarial, and financial services are not provided as part of the Devtreez subscription unless separately contracted with an eligible professional/partner. Devtreez does not provide legal, tax, accounting, investment, or financial advice.";

export const ANNUAL_NOTE = "12 months for the price of 10";

// Rows of the plan comparison, in display order.
export const comparisonRows = [
  { key: "bestFor", label: "Best for" },
  { key: "coverage", label: "Entities and users" },
  { key: "hours", label: "Shared managed-service hours" },
  { key: "support", label: "Support channels and response target" },
  { key: "reviews", label: "Reviews" },
  { key: "launch", label: "Business launch and compliance coordination" },
  { key: "it", label: "IT, cloud and business email" },
  { key: "crm", label: "CRM, sales and operations" },
  { key: "growth", label: "Digital presence and growth" },
  { key: "software", label: "Website and software changes" },
  { key: "ai", label: "AI allowance" },
];

export const plans = [
  {
    id: "essential",
    name: "Essential",
    monthlyPrice: "₹4,999",
    monthlyValue: 4999,
    annualPrice: "₹49,990",
    annualValue: 49990,
    usd: { monthlyPrice: "$99", monthlyValue: 99, annualPrice: "$990", annualValue: 990 },
    summary: "Essential systems, set up properly and kept in order.",
    rows: {
      bestFor: "Founders and small businesses establishing essential systems",
      coverage: "1 business entity; up to 3 users",
      hours: "4 shared managed-service hours/month",
      support: "Email + WhatsApp; acknowledgement within 2 working days",
      reviews: "Quarterly review",
      launch: "Document checklist, deadline tracker, partner referral/coordination for business-launch/compliance needs",
      it: "Basic domain/website/hosting/business-email administration within shared hours",
      crm: "Basic lead-capture or CRM configuration support",
      growth: "Google Business Profile/SEO checklist and guidance",
      software: "Minor content/configuration changes within shared hours",
      ai: "One active starter workflow; up to 100 text AI actions/month",
    },
    ai: { workflows: "1 active starter workflow", actions: "Up to 100 text AI actions/month", assistant: null },
  },
  {
    id: "growth",
    name: "Growth",
    monthlyPrice: "₹9,999",
    monthlyValue: 9999,
    annualPrice: "₹99,990",
    annualValue: 99990,
    usd: { monthlyPrice: "$199", monthlyValue: 199, annualPrice: "$1,990", annualValue: 1990 },
    featured: true,
    summary: "Connected sales, operations and digital-growth support for a growing team.",
    rows: {
      bestFor: "Growing teams needing connected sales, operations and digital-growth support",
      coverage: "1 business entity; up to 10 users",
      hours: "10 shared managed-service hours/month",
      support: "Email, WhatsApp + ticketing; acknowledgement within 1 working day",
      reviews: "Monthly review",
      launch: "Monthly compliance coordination/document collection support",
      it: "Workspace/email administration plus routine IT/vendor coordination within shared hours",
      crm: "CRM workflow, reporting and billing/accounting-software coordination",
      growth: "Local SEO/campaign coordination; up to 4 approved social-content drafts/month within capacity",
      software: "Website conversion improvements and minor integrations within shared hours",
      ai: "Up to 2 active standard workflows; up to 500 text AI actions/month",
    },
    ai: { workflows: "Up to 2 active standard workflows", actions: "Up to 500 text AI actions/month", assistant: null },
  },
  {
    id: "business-pro",
    name: "Business Pro",
    monthlyPrice: "₹19,999",
    monthlyValue: 19999,
    annualPrice: "₹1,99,990",
    annualValue: 199990,
    usd: { monthlyPrice: "$399", monthlyValue: 399, annualPrice: "$3,990", annualValue: 3990 },
    summary: "A more active outsourced business-systems partner across several workstreams.",
    rows: {
      bestFor: "Established SMEs needing a more active outsourced business-systems partner",
      coverage: "1 business entity; up to 25 users",
      hours: "20 shared managed-service hours/month",
      support: "Priority ticket, email + WhatsApp; acknowledgement within 4 business hours",
      reviews: "Monthly review + quarterly roadmap",
      launch: "Priority multi-workstream coordination",
      it: "Defined-system monitoring, backup/security review and vendor coordination",
      crm: "Multi-system CRM/ERP integrations, dashboards and process optimisation",
      growth: "Marketing strategy/performance review; up to 8 approved social-content drafts/month within capacity",
      software: "Advanced maintenance and small improvements within shared hours",
      ai: "Up to 4 active workflows plus one basic AI knowledge/lead assistant; up to 2,000 text AI actions/month",
    },
    ai: {
      workflows: "Up to 4 active workflows",
      actions: "Up to 2,000 text AI actions/month",
      assistant: "One basic AI knowledge/lead assistant",
    },
  },
  {
    id: "custom",
    name: "Custom",
    monthlyPrice: "from ₹30,000",
    monthlyValue: 30000,
    annualPrice: null,
    annualValue: null,
    usd: { monthlyPrice: "from $599", monthlyValue: 599, annualPrice: null, annualValue: null },
    annualText: "Annual scope and price quoted after discovery",
    summary: "Multi-site, multi-entity, complex, regulated, high-volume or custom-integrated operations.",
    rows: {
      bestFor: "Multi-site/multi-entity, complex, regulated, high-volume, or custom-integrated operations",
      coverage: "Entities, sites and users defined in your proposal",
      hours: "Defined team and capacity in your proposal",
      support: "SLA defined in your proposal",
      reviews: "Review cadence defined in your proposal",
      launch: "Scope defined in your proposal",
      it: "Systems and security needs defined in your proposal",
      crm: "Implementation plan defined in your proposal",
      growth: "Scope defined in your proposal",
      software: "May include bespoke software and advanced integrations only when contracted",
      ai: "AI/workflow allowance defined in your proposal; may include custom AI agents/RAG only when contracted",
    },
    ai: {
      workflows: "AI/workflow allowance defined in your proposal",
      actions: "Defined in your proposal",
      assistant: "Custom AI agents/RAG only when contracted",
    },
    customDetails: [
      "Defined team/capacity, SLA, users, systems, security needs, AI/workflow allowance, implementation plan, and third-party costs in proposal",
      "May include custom AI agents/RAG, bespoke software, advanced integrations, on-site coverage and a dedicated account owner only when contracted",
    ],
  },
];

export const getPlan = (id) => plans.find((p) => p.id === id);

/**
 * Displayed price for a plan in the chosen billing period and currency ("INR" or "USD").
 * Never computed: strings come from `plans`.
 */
export function planPrice(plan, billing, currency = "INR") {
  const p = currency === "USD" ? plan.usd : plan;
  if (billing === "annual") {
    return p.annualPrice
      ? { amount: p.annualPrice, unit: "/year, paid upfront", note: ANNUAL_NOTE }
      : { amount: null, unit: "", note: plan.annualText };
  }
  return plan.id === "custom"
    ? { amount: currency === "USD" ? "From $599" : "From ₹30,000", unit: "/month", note: "Scope and price confirmed after discovery" }
    : { amount: p.monthlyPrice, unit: "/month", note: "Billed monthly" };
}

export const includedInSubscription = [
  "Discovery of your business, systems and priorities",
  "Coordination across the work you choose each month",
  "Routine administration and maintenance within your plan’s capacity",
  "A transparent task tracker: every task prioritised, owned, and inside capacity or approved before it starts",
  "Escalation to specialists where appropriate",
];

export const separatelyQuoted = [
  {
    group: "Government and professional",
    items: [
      "Government fees",
      "CA/CS/lawyer/professional fees",
      "Tax, audit, legal, investment or financial advice",
      "Statutory filing, certification or representation",
    ],
  },
  {
    group: "Third-party costs",
    items: [
      "Paid-media (advertising) spend",
      "Domains, hosting, email/CRM/ERP/AI licences",
      "Hardware",
      "Travel and on-site support",
    ],
  },
  {
    group: "Projects and extra capacity",
    items: [
      "Data-entry projects",
      "New websites, apps or custom software",
      "Major redesigns",
      "Complex migrations",
      "Premium integrations",
      "Work beyond your plan’s capacity",
    ],
  },
];

export const aiDefinitions = {
  action: "An AI action is one text-model request or workflow decision.",
  workflow: "An active workflow is one configured, approved automation with a defined trigger, action, owner and monitoring.",
  exclusions:
    "AI allowances exclude voice/media generation, large-file OCR, custom-model training, data labelling, high-volume APIs, paid connectors and third-party AI/software licences.",
  overage: "Need more? We agree a written usage cap with you before any extra usage. You are never billed for AI overage you haven’t approved.",
  limits:
    "AI workflows assist your team and are reviewed by a named person on your side. They are not error-free, and they never make autonomous legal, financial, medical or employment decisions.",
};

// Outcome-first examples of what AI is used for, matched to the plan where it first fits.
export const aiExamples = [
  { title: "Lead routing", text: "Read each new enquiry, tag the need and urgency, and assign it to the right person.", plan: "Essential" },
  { title: "Follow-up summaries", text: "Turn call or meeting notes into a short summary and next steps for your CRM.", plan: "Growth" },
  { title: "Document extraction", text: "Pull fields such as invoice numbers, dates and amounts from suitable documents into a sheet for review.", plan: "Growth" },
  { title: "FAQ / knowledge assistant", text: "Answer common customer or staff questions from your approved documents, with a hand-off to a person.", plan: "Business Pro" },
];

export const sharedHoursExplained = [
  {
    title: "One pool, your priorities",
    text: "Your monthly shared hours are one pool used across whichever workstreams matter that month: an email issue, a CRM change, a website update or an AI workflow.",
  },
  {
    title: "Every task is tracked",
    text: "Each request goes into your task tracker with an owner and an estimate. We agree the priority with you before work starts.",
  },
  {
    title: "No surprises",
    text: "If something won’t fit in this month’s capacity, we tell you first. You choose: schedule it for next month, move to a larger plan, or approve a separate quote.",
  },
];

export const planFaqs = [
  {
    q: "Do you work with businesses outside India?",
    a: "Yes. We work with growing businesses in India and worldwide, remotely and across time zones. International plans are priced in US dollars: Essential $99, Growth $199 and Business Pro $399 a month, or Custom from $599. Business launch and compliance coordination with CAs, CSs and government portals is an India service; for other countries we coordinate with your local advisers.",
  },
  {
    q: "What does every plan include?",
    a: "Every plan can request support across business-setup coordination, IT, CRM/operations, marketing, software and AI. The difference between plans is capacity: shared hours, covered users, response target, recurring outputs and AI allowance. New builds, statutory filings, licences and specialist professional services are quoted separately.",
  },
  {
    q: "How do the shared hours work?",
    a: "Your plan gives you a monthly pool of managed-service hours used across the work you choose. Every task is prioritised, given an owner and logged in your task tracker. If a task won’t fit, we tell you before work starts and you decide whether to wait, upgrade, or approve a separate quote.",
  },
  {
    q: "How does annual payment work?",
    a: "Annual plans are paid upfront and cost 12 months for the price of 10 for the same fixed scope: ₹49,990 / $990 for Essential, ₹99,990 / $1,990 for Growth and ₹1,99,990 / $3,990 for Business Pro. Custom annual scope and price are quoted after discovery. Prices are per business entity and exclude GST (India) or applicable taxes (international) and third-party charges.",
  },
  {
    q: "Is setup included?",
    a: "Your first weeks start with discovery, onboarding of your covered users and systems, and your first priorities, using your plan’s shared hours. Setting up new systems from scratch, migrations, new websites or software, and other major implementation work are scoped and approved separately before they start.",
  },
  {
    q: "Who does regulated work like filings, audits or legal documents?",
    a: "Independent professionals such as CAs, CSs and lawyers. Devtreez coordinates the operational side, such as checklists, document collection and deadlines, and connects you with an appropriate professional or works with the one you already use. They contract with you and their fees are separate. Devtreez does not provide legal, tax, accounting, investment or financial advice.",
  },
  {
    q: "How is AI usage counted?",
    a: "An AI action is one text-model request or workflow decision; an active workflow is one configured, approved automation with a defined trigger, action, owner and monitoring. Allowances exclude voice/media generation, large-file OCR, custom-model training, data labelling, high-volume APIs, paid connectors and third-party licences. Any extra usage needs a written, approved cap first.",
  },
  {
    q: "Who owns our accounts and data?",
    a: "Your business does. Domains, workspace, CRM and other accounts should be held in your business’s name, and we work through the access you grant. Data handling, access and hand-over on exit are written into your service agreement.",
  },
  {
    q: "Can we switch plans or cancel?",
    a: "Yes. How plan changes, notice periods and annual-plan cancellations work is set out in your service agreement before you sign, and we walk you through it during the free review.",
  },
];

// FAQs shown on the home page (and used for its FAQPage schema).
export const homeFaqs = [
  {
    q: "What does Devtreez actually do?",
    a: "We set up, run and improve the business systems a growing SME depends on: business-setup coordination, managed IT and business email, CRM and operations, digital growth, custom software and integrations, and practical AI automation, under one plan and one accountable team.",
  },
  ...[0, 1, 2, 5, 6, 8].map((i) => planFaqs[i]),
];
