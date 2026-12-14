import { tiers } from "./globalServices";

// Buyer guides: honest cost and decision guides for international buyers. Every price comes from
// the canonical USD tiers in globalServices.js, so the guides never drift from the pricing page.
// No invented statistics, client results or competitor prices: cost drivers and trade-offs only.

const usd = (id) => `$${tiers[id].basePrice.toLocaleString("en-US")}${tiers[id].plus ? "+" : ""}`;

export const guides = [
  {
    slug: "custom-crm-cost",
    service: "crm-development",
    eyebrow: "Cost guide",
    title: "How much does a custom CRM cost for a small business?",
    metaTitle: "How Much Does a Custom CRM Cost? Small Business Guide | Devtreez",
    metaDescription: `What a custom CRM costs for a small business, what drives the price and when an off-the-shelf CRM is the better choice. Our CRMs start from ${usd("basic-crm")}.`,
    intro:
      "A plain answer with our real starting prices, what pushes the cost up or down, the running costs to plan for, and an honest view of when you should buy an off-the-shelf CRM instead.",
    answer: `At Devtreez, a basic custom CRM starts from ${usd("basic-crm")} and an advanced CRM with automation, reporting and integrations starts from ${usd("advanced-crm")}. Larger systems that combine a CRM with operations, portals or ERP modules start from ${usd("custom-business-software")}. Hosting, messaging and email-sending fees are separate. The final price is confirmed in a written quotation after a free consultation.`,
    tiers: ["basic-crm", "advanced-crm", "custom-business-software"],
    sections: [
      {
        heading: "What drives the cost of a custom CRM",
        intro: "Two CRMs for teams of the same size can differ a lot in price. These are the factors that matter most:",
        bullets: [
          "Pipeline complexity: one simple sales pipeline costs less than several pipelines with different stages, approvals and hand-offs.",
          "Users and roles: who can see and edit what. Field-level permissions and manager views add work.",
          "Integrations: email, calendar, WhatsApp, telephony, accounting, your website forms or e-commerce store. Each connection is designed, built and tested.",
          "Data migration: importing clean contacts from one spreadsheet is quick; merging years of records from several tools takes longer.",
          "Automation and AI: follow-up reminders, lead assignment rules, AI lead scoring or summaries.",
          "Reporting: a few dashboards versus custom reports for every manager.",
          "Quotes, invoices and documents generated from the CRM.",
        ],
      },
      {
        heading: "Running costs to plan for",
        intro: "The build is a one-time cost. A custom CRM also has running costs, which we list in every quotation:",
        bullets: [
          "Hosting and database, usually modest for a small team, billed by the cloud provider.",
          "Email-sending, SMS or WhatsApp Business messaging fees, billed by those providers.",
          "AI usage fees if you use AI scoring or summaries, billed by the model provider.",
          "Optional maintenance after the warranty period, for updates, fixes and small changes.",
        ],
      },
      {
        heading: "Custom CRM or an off-the-shelf CRM?",
        intro:
          "Often a ready-made CRM such as HubSpot, Zoho or Pipedrive is the right answer, and we’ll tell you so in the consultation. Here is how we think about it:",
        bullets: [
          "Choose off-the-shelf when your process is close to a standard sales pipeline, you need to start this week and per-user pricing is affordable for your team size.",
          "Consider custom when your process, pricing rules or approvals don’t fit standard tools, when you need deep integration with your own systems, or when per-user licences grow expensive as the team grows.",
          "Consider custom when you want to own the software and data outright. With Devtreez, code, designs and data belong to you, and ownership transfers as milestones are paid.",
          "A middle path: start with an off-the-shelf CRM and add custom automations or integrations around it. We build those too.",
        ],
      },
      {
        heading: "How to keep the cost down",
        bullets: [
          "Start with the smallest version that replaces your spreadsheet: leads, contacts, pipeline and follow-ups.",
          "Clean your data before migration, or agree a simple import first and tidy up later.",
          "Add integrations and AI features in a second phase once the team uses the CRM every day.",
          "Ask for a fixed price per milestone so you can stop after any milestone and still keep what was built.",
        ],
      },
      {
        heading: "How we quote a CRM project",
        bullets: [
          "A free 20–30 minute consultation by video, scheduled in your time zone.",
          "A written proposal with scope, milestones, price, timeline and what’s excluded.",
          "Work starts after you approve the proposal; milestones are invoiced as agreed.",
          "Demos at each milestone, so you see the CRM working before the final payment.",
        ],
      },
    ],
    faqs: [
      { q: "How long does it take to build a custom CRM?", a: "A basic CRM typically takes a few weeks from an agreed scope; an advanced CRM with integrations takes longer. We confirm the timeline in your written proposal." },
      { q: "Can we start small and add features later?", a: "Yes. Most CRMs are best built in phases: the core pipeline first, then integrations, automation and reporting once the team is using it." },
      { q: "Who owns the CRM and the data?", a: "You do. Ownership of the code, designs and data is written into the agreement and transfers to you as milestones are paid." },
      { q: "Can you migrate data from spreadsheets or another CRM?", a: "Yes, from spreadsheets or most CRMs, with a test import before the final move." },
    ],
  },
  {
    slug: "ai-automation-cost",
    service: "ai-automation",
    eyebrow: "Cost guide",
    title: "How much does AI automation cost for a small business?",
    metaTitle: "How Much Does AI Automation Cost? Small Business Guide | Devtreez",
    metaDescription: `What AI automation and custom AI agents cost, the running costs to expect and how to work out if a workflow is worth automating. Automation from ${usd("basic-automation")}.`,
    intro:
      "Our real starting prices for workflow automation and AI agents, the separate running costs, and a simple way to estimate whether automating a task is worth it for your business.",
    answer: `At Devtreez, automating one well-defined workflow starts from ${usd("basic-automation")}, several connected workflows with AI steps from ${usd("business-automation")}, and a custom AI agent grounded in your data from ${usd("ai-agent-development")}. AI model usage, automation-platform subscriptions and hosting are billed separately by those providers. The final price is confirmed in a written quotation after a free consultation.`,
    tiers: ["basic-automation", "business-automation", "ai-agent-development"],
    sections: [
      {
        heading: "One-time build vs running costs",
        intro: "AI automation has two kinds of cost, and both should be in any quotation you accept:",
        bullets: [
          "The one-time implementation: mapping the process, building the workflow or agent, testing it with real examples and handing it over.",
          "Running costs: AI model usage (for example from OpenAI, Anthropic or Google), automation platforms such as n8n, Make or Zapier, hosting, and messaging fees. These depend on volume and are billed by the providers.",
          "We estimate running costs during discovery so there are no surprises after launch.",
        ],
      },
      {
        heading: "What drives the price",
        bullets: [
          "How clearly the process is defined today. A process that is already written down is cheaper to automate.",
          "The number of tools involved and whether they have APIs or webhooks.",
          "How much judgement the task needs. Sorting and summarising is simpler than taking actions in your systems.",
          "Safeguards: approvals, error alerts, logs and human review of important decisions.",
          "For AI agents: how much of your own content the agent must know, the channels it works on (website chat, WhatsApp, email, voice) and the evaluation needed before launch.",
        ],
      },
      {
        heading: "Is a workflow worth automating? A quick estimate",
        intro: "Use your own numbers. This is a rough first check, not a guarantee of savings:",
        bullets: [
          "Hours per week the task takes × the hourly cost of the person doing it = what the task costs you each week.",
          "Multiply by 52 for a yearly figure and compare it with the build price plus a year of running costs.",
          "Count the hidden costs too: slow replies to leads, errors from re-typing data, and work that waits when someone is away.",
          "If the yearly cost of the task is well above the build and running costs, it’s worth a closer look in a consultation.",
        ],
      },
      {
        heading: "Good first workflows for a small business",
        bullets: [
          "Lead capture and routing: new enquiries from your website or ads go straight to the right person with an instant acknowledgement.",
          "Email triage: incoming emails sorted, summarised and drafted for a person to approve.",
          "Document processing: details extracted from invoices, forms or applications into your systems.",
          "Weekly reporting assembled automatically from the tools you already use.",
          "A support or FAQ agent that answers from your approved content and hands off to a person when unsure.",
        ],
      },
      {
        heading: "When not to automate",
        bullets: [
          "The process changes every week or isn’t agreed internally yet.",
          "The task happens a few times a month and takes minutes.",
          "Mistakes would be costly and there is no practical way for a person to review the output.",
        ],
      },
    ],
    faqs: [
      { q: "Why are AI usage fees billed separately?", a: "They depend on how much the automation or agent is used. Billing them directly from the provider keeps our implementation price fixed and the running costs transparent." },
      { q: "Do I need n8n, Make or Zapier?", a: "Not always. We choose the simplest reliable option for your process and explain the trade-offs, including platform subscription costs, before you commit." },
      { q: "How do you stop AI from making mistakes?", a: "We ground answers in your approved content, limit what the AI may do, test it against real examples before launch and keep a person in control of important decisions." },
      { q: "Can we start with one workflow?", a: "Yes. Starting with one well-defined workflow is often the best way to see the value before automating more." },
    ],
  },
];

export const getGuide = (slug) => guides.find((g) => g.slug === slug);
export const guidesForService = (serviceSlug) => guides.filter((g) => g.service === serviceSlug);
