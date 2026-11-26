import { Bot, Building2, Code2, Cloud, LineChart, Workflow } from "lucide-react";

// The six solution pillars. Each powers a card on the home page and its own page at /solutions/:slug.
export const solutions = [
  {
    slug: "business-launch-compliance-coordination",
    icon: Building2,
    name: "Business Launch & Compliance Coordination",
    shortName: "Launch & compliance coordination",
    image: "finance-docs",
    imageAlt: "Invoices and business documents on a desk with a calculator",
    outcome: "Know what your business needs, when it’s due, and who is handling it.",
    h1: "Start and stay organised without chasing paperwork alone.",
    intro:
      "We organise the operational side of setting up and running a business: checklists, documents, deadlines and readiness, and we coordinate with the independent professionals who do the regulated work.",
    problem:
      "Registrations, renewals, document requests and filing deadlines arrive from different directions. They’re usually tracked in someone’s head or a WhatsApp chat, so the business finds out something was due only when it’s urgent.",
    outcomes: [
      "One checklist of what your business needs at its current stage",
      "Deadlines visible weeks ahead instead of the night before",
      "Documents collected once, organised, and shared only with the people who need them",
      "The right independent professional engaged at the right time",
    ],
    recurring: [
      "Document checklists and organised, access-controlled document collection",
      "A deadline and renewal tracker with reminders, based on dates your advisers confirm",
      "Coordination with your CA, CS or lawyer, or a referral to an appropriate independent professional",
      "Software and process readiness, such as billing and record-keeping set up so your adviser’s work is easier",
      "Status updates for every item in your task tracker",
    ],
    examples: [
      "Getting invoices and billing-software exports ready on time for your accountant’s monthly work",
      "A single renewal calendar for licences, insurance, domains and statutory dates your advisers have confirmed",
      "Collecting onboarding documents for a new bank account or marketplace seller account without repeated requests",
    ],
    boundaries: [
      "Devtreez does not complete statutory filings, certify documents or represent you before any authority. Those are done by you or an eligible professional.",
      "Government registrations such as Udyam are made on the official government portal. Devtreez does not charge a fee for a government registration.",
      "Government fees and CA/CS/lawyer fees are separate and paid to the government or the professional.",
      "Devtreez does not provide legal, tax, accounting, investment or financial advice.",
      "Registrations, filings and adviser coordination described here are for businesses in India. For businesses registered elsewhere, we coordinate the same way with your local advisers.",
    ],
    planNote: "Essential includes the checklist, deadline tracker and partner referral/coordination; Growth adds monthly coordination and document collection; Business Pro adds priority multi-workstream coordination.",
    faqs: [
      {
        q: "Will you file my GST, ITR or company returns?",
        a: "No. Statutory filings, certification and representation are done by you or an eligible professional such as a CA or CS. We coordinate the operational side: checklists, document collection, deadlines and readiness. We can work with the professional you already use or help you find one, who then contracts with you directly.",
      },
      {
        q: "Do you charge for Udyam or other government registrations?",
        a: "No. Government registrations are made on the official portals and any government fee is paid to the government. Our subscription covers coordination and organisation, not the registration itself.",
      },
      {
        q: "Who decides which registrations my business needs?",
        a: "Your adviser. We help you prepare the information and questions, keep the resulting checklist and deadlines organised, and follow up on documents.",
      },
    ],
    metaTitle: "Business Launch & Compliance Coordination for SMEs | Devtreez",
    metaDescription:
      "Checklists, document collection, deadline tracking and coordination with independent CAs, CSs and lawyers, so your business setup and compliance stay organised.",
  },
  {
    slug: "managed-it-business-email",
    icon: Cloud,
    name: "Managed IT, Cloud & Business Email",
    shortName: "Managed IT & business email",
    image: "cloud",
    imageAlt: "Server racks with network cabling in a data centre",
    outcome: "Email, accounts and cloud tools under your control, with one place to ask for help.",
    h1: "Business email, accounts and cloud tools that simply work.",
    intro:
      "We look after the everyday IT a growing business depends on: your domain, business email, user accounts, hosting and basic security, plus the vendors behind them.",
    problem:
      "The domain is registered to a former employee. Passwords are shared. Nobody is sure who still has access. Invoices land in customers’ spam. And the “IT person” is whoever happens to be free.",
    outcomes: [
      "Your domain, DNS and business email under your company’s control",
      "People get the right access on day one and lose it on their last day",
      "Basic backups and security settings checked instead of assumed",
      "One place to raise an IT issue and see what’s happening with it",
    ],
    recurring: [
      "Domain and DNS administration, including email authentication (SPF, DKIM, DMARC) and renewal reminders",
      "Business email and workspace administration: users, groups, shared drives and mailboxes",
      "Access lifecycle for joiners, movers and leavers, including multi-factor authentication",
      "Website hosting administration",
      "Basic backup and security review of covered systems",
      "Helpdesk triage and coordination with your internet, software and hosting vendors",
    ],
    examples: [
      "Moving the team from personal Gmail IDs to name@yourcompany.com addresses",
      "Fixing quotes and invoices that land in spam by correcting SPF, DKIM and DMARC records",
      "Removing a departing employee’s access to email, CRM and shared drives on the same day",
    ],
    boundaries: [
      "Licences for workspace, email, hosting, domains and security tools are paid to the provider or passed through at cost.",
      "Hardware supply and repair, travel and on-site visits are quoted separately.",
      "Complex migrations (for example, moving years of mail between providers) are scoped and quoted before they start.",
      "Coverage is for the users and systems your plan covers. This is not a 24×7 security operations service.",
    ],
    planNote: "Essential covers basic domain, website, hosting and business-email administration; Growth adds routine IT and vendor coordination; Business Pro adds defined-system monitoring and backup/security reviews.",
    faqs: [
      {
        q: "Do you supply laptops or software licences?",
        a: "Hardware and licences are separate. We can help you choose and set them up, but you buy them from the provider, or we pass the cost through at cost with your approval.",
      },
      {
        q: "Can you work with our current email or hosting provider?",
        a: "Usually, yes. We start by reviewing what you have. Changing provider is only recommended when there’s a clear reason, and a migration is quoted before it starts.",
      },
      {
        q: "Is this 24×7 support?",
        a: "No. Each plan has a defined response target for acknowledging requests, from 2 working days on Essential to 4 business hours on Business Pro. Round-the-clock coverage can be discussed for a Custom plan.",
      },
    ],
    metaTitle: "Managed IT, Cloud & Business Email for SMEs | Devtreez",
    metaDescription:
      "Domain, DNS and business email administration, user access, hosting and basic backup/security reviews, with helpdesk and vendor coordination for growing teams.",
  },
  {
    slug: "crm-operations",
    icon: Workflow,
    name: "CRM, Sales & Operations Systems",
    shortName: "CRM, sales & operations",
    image: "teamwork",
    imageAlt: "Overhead view of a team working together on laptops",
    outcome: "Every enquiry, quote and follow-up in one place your team actually uses.",
    h1: "Never lose a lead, quote or follow-up again.",
    intro:
      "We set up and run the systems that move a customer from first enquiry to paid invoice: lead capture, CRM, quotations, follow-ups and the reports owners rely on.",
    problem:
      "Enquiries arrive by phone, WhatsApp, the website and marketplaces. Quotes are built in Excel, follow-ups depend on memory, and the owner can’t see what’s in the pipeline without asking around.",
    outcomes: [
      "Every enquiry captured in one pipeline, with an owner",
      "A standard path from quotation to invoice",
      "Follow-ups that happen on time, with reminders",
      "Weekly numbers the owner trusts",
    ],
    recurring: [
      "Lead capture from website forms, email and WhatsApp into your CRM",
      "CRM setup and administration: stages, fields, users and permissions",
      "Pipeline, quotation and invoice workflows, connected to your billing or accounting software where it supports it",
      "Reports and dashboards for sales and operations",
      "Adoption support: training, tidying stuck records and adjusting workflows as the team uses them",
    ],
    examples: [
      "A distributor assigning each dealer enquiry to a sales rep and reminding them if a quote has no reply after three days",
      "A professional-services firm tracking proposals from first call to signed engagement",
      "A manufacturer’s order-status dashboard that sales and production both read",
    ],
    boundaries: [
      "CRM, ERP and accounting-software licences are paid to the provider.",
      "Full ERP implementations and custom ERP builds are not part of Essential or Growth. They are scoped as projects, or covered under a Custom plan.",
      "Bulk data entry and large data migrations are quoted as projects.",
    ],
    planNote: "Essential covers basic lead capture or CRM configuration; Growth adds CRM workflows, reporting and billing/accounting-software coordination; Business Pro adds multi-system CRM/ERP integrations, dashboards and process optimisation.",
    faqs: [
      {
        q: "Which CRM do you use?",
        a: "The one that fits your team, process and budget. Small teams often start with a simple pipeline, and others need a dedicated CRM. We recommend after the review; you own the account and licence.",
      },
      {
        q: "Can you move our existing data in?",
        a: "Small clean-ups and imports fit within your shared hours. Large or messy migrations and bulk data entry are quoted as a project first.",
      },
      {
        q: "Do you build ERP systems on the subscription?",
        a: "No. Business Pro covers integrations, dashboards and process optimisation across your existing systems. A new ERP or custom ERP build is a separately scoped project.",
      },
    ],
    metaTitle: "CRM, Sales & Operations Systems for Growing SMEs | Devtreez",
    metaDescription:
      "Lead capture, CRM setup and administration, quotation-to-invoice workflows, reports and adoption support, managed on a clear monthly plan.",
  },
  {
    slug: "digital-growth",
    icon: LineChart,
    name: "Digital Presence & Growth Marketing",
    shortName: "Digital presence & growth",
    image: "data",
    imageAlt: "Analytics dashboard with charts on a monitor",
    outcome: "Be easy to find, easy to trust and easy to contact, with reporting tied to real enquiries.",
    h1: "Be easy to find, easy to trust and easy to contact.",
    intro:
      "We keep your website, Google Business Profile and local visibility in shape, coordinate content and campaigns, and report on what actually produces enquiries.",
    problem:
      "The website is out of date, the Google Business Profile is unclaimed or wrong, posting is irregular, and money goes into ads without anyone knowing which enquiries they produced.",
    outcomes: [
      "Accurate listings where local customers look",
      "A website that is maintained and makes contacting you easy",
      "Consistent content within an agreed monthly allowance",
      "Reports that connect activity to enquiries",
    ],
    recurring: [
      "Website maintenance and content updates within shared hours",
      "Google Business Profile management and local visibility",
      "SEO foundations: technical health, on-page basics and local listing consistency",
      "Content and campaign coordination, including approved social-content drafts within your plan’s allowance",
      "Analytics and enquiry reporting",
    ],
    examples: [
      "Keeping opening hours, services and photos current on your Google Business Profile",
      "A landing page and enquiry form for a trade show or seasonal offer",
      "A monthly view of enquiries by source, so you can see what is worth continuing",
    ],
    boundaries: [
      "Advertising spend is paid directly to the ad platforms and is not part of the management fee.",
      "Content production beyond your plan’s draft allowance, such as photo or video shoots and design-heavy creative, is quoted separately.",
      "New websites and major redesigns are projects with their own quote.",
      "No one can guarantee search rankings or a number of leads, and we don’t.",
    ],
    planNote: "Essential includes a Google Business Profile/SEO checklist and guidance; Growth adds local SEO/campaign coordination and up to 4 approved social-content drafts a month; Business Pro adds a marketing strategy/performance review and up to 8 drafts a month.",
    faqs: [
      {
        q: "Is advertising spend included?",
        a: "No. Our plan covers managing and coordinating your digital presence. Ad spend is paid directly to Google, Meta or other platforms, and you set the budget.",
      },
      {
        q: "Do you guarantee first-page rankings?",
        a: "No. We work on the foundations that help, such as an accurate profile, a healthy website and relevant content, and report honestly on the results.",
      },
      {
        q: "Who writes and approves posts?",
        a: "We draft within your plan’s allowance and you approve before anything is published.",
      },
    ],
    metaTitle: "Digital Presence, Local SEO & Growth Marketing for SMEs | Devtreez",
    metaDescription:
      "Website maintenance, Google Business Profile, local SEO foundations, content and campaign coordination, and enquiry reporting. Ad spend kept separate.",
  },
  {
    slug: "ai-automation",
    icon: Bot,
    name: "AI Automation & Assistants",
    shortName: "AI automation & assistants",
    image: "genai",
    imageAlt: "3D render of the letters AI on a digital network",
    outcome: "Hours back from repetitive work, with a person in control of every workflow.",
    h1: "Practical AI that saves your team time, with a person in control.",
    intro:
      "Every AI workflow starts with a business use case, a data source, a human owner, an approval step and monitoring. Only then do we choose the technology.",
    problem:
      "Teams retype the same replies, copy details between systems and write up the same summaries every day. They’ve heard a lot about AI but worry about mistakes, data and cost.",
    outcomes: [
      "Faster, more consistent replies and follow-ups",
      "Less copying of information between systems",
      "Clear ownership: someone on your team approves what each workflow does",
      "Usage you can see and limits you agreed in advance",
    ],
    recurring: [
      "Use-case discovery and prioritisation",
      "Workflow setup within your plan’s active-workflow allowance: trigger, action, owner and monitoring",
      "Monthly monitoring and review of AI actions used",
      "Prompt and knowledge updates as your business changes",
      "A basic AI knowledge/lead assistant on Business Pro",
    ],
    examples: [
      "Lead routing: tag each new enquiry by need and urgency and assign it to the right person",
      "A FAQ/knowledge assistant answering from your approved documents, with hand-off to a person",
      "Follow-up summaries: turn call notes into a short summary and next steps in your CRM",
      "Document extraction: pull invoice or purchase-order fields into a sheet for review, where documents are suitable",
    ],
    underTheHood: [
      {
        title: "Retrieval (RAG)",
        text: "A knowledge assistant finds the relevant passages in your approved documents and answers from them, so replies stay grounded in your own information.",
      },
      {
        title: "Agents",
        text: "Multi-step workflows that use tools, such as reading an enquiry, looking up a record and drafting a reply for approval. Custom AI agents and RAG systems are available on Custom plans or as a scoped project.",
      },
    ],
    boundaries: [
      "An AI action is one text-model request or workflow decision; an active workflow is one configured, approved automation with a defined trigger, action, owner and monitoring.",
      "Allowances exclude voice/media generation, large-file OCR, custom-model training, data labelling, high-volume APIs, paid connectors and third-party AI/software licences.",
      "Extra usage needs a written, approved usage cap first. We never surprise-bill AI overage.",
      "AI workflows are not error-free and never make autonomous legal, financial, medical or employment decisions.",
    ],
    demoLinks: ["ai-support-copilot", "invoice-automation-suite"],
    planNote: "Essential: one active starter workflow and up to 100 text AI actions a month. Growth: up to 2 active standard workflows and 500 actions. Business Pro: up to 4 active workflows plus one basic AI knowledge/lead assistant and 2,000 actions.",
    faqs: [
      {
        q: "What counts as an AI action?",
        a: "One text-model request or workflow decision. For example, classifying one enquiry or drafting one summary is one action.",
      },
      {
        q: "What happens if we use more than our allowance?",
        a: "We tell you before you reach it. Extra usage only happens under a written, approved usage cap. You are never billed for overage you didn’t agree to.",
      },
      {
        q: "Which AI provider processes our data?",
        a: "It depends on the workflow. Before a workflow goes live, we document which provider processes which data and agree it with you.",
      },
    ],
    metaTitle: "Practical AI Automation & Assistants for SMEs | Devtreez",
    metaDescription:
      "Use-case-first AI workflows such as lead routing, knowledge assistants, follow-up summaries and document extraction, with human owners, monitoring and clear usage limits.",
  },
  {
    slug: "custom-software-integrations",
    icon: Code2,
    name: "Custom Software, Websites & Integrations",
    shortName: "Custom software & integrations",
    image: "web-dev",
    imageAlt: "Website source code on a laptop screen",
    outcome: "Software, websites and integrations built to fit how you work, then kept running.",
    h1: "When off-the-shelf tools stop fitting, we build what you need.",
    intro:
      "Devtreez started as a software studio and still is one. We design and build websites, web apps, mobile apps and integrations, then manage them on your subscription.",
    problem:
      "The business has outgrown spreadsheets and disconnected apps. People retype the same data in three places, and the tools available don’t match how the team actually works.",
    outcomes: [
      "Tools that fit your process instead of the other way round",
      "Integrations that remove double entry between systems",
      "Code and accounts owned by your business",
      "Ongoing maintenance and small improvements after launch",
    ],
    recurring: [
      "After launch: maintenance, monitoring of covered systems and small improvements within shared hours",
      "Hosting and deployment administration",
      "Minor integrations and configuration changes",
    ],
    projectWork: [
      "Websites and e-commerce stores",
      "Web apps, customer and partner portals",
      "Mobile apps",
      "Integrations and APIs between your systems",
      "Data migration",
    ],
    examples: [
      "A dealer portal where distributors place repeat orders that flow straight into the order system",
      "Connecting a website form, CRM and accounting software so a quote never has to be retyped",
      "A mobile app for field staff to log visits and photos",
    ],
    boundaries: [
      "Design, build and migration are project-scoped with their own quote and timeline, approved before work starts.",
      "Hosting, domains and third-party licences are separate.",
      "After launch, maintenance and small improvements run on your subscription; major new features are quoted.",
    ],
    demoLinks: ["connected-fleet-dashboard", "personalised-commerce-platform"],
    planNote: "Every plan includes minor changes within shared hours; Growth adds conversion improvements and minor integrations; Business Pro adds advanced maintenance and small improvements. New builds are always quoted separately.",
    faqs: [
      {
        q: "Is building a new website or app included in a plan?",
        a: "No. New builds are scoped and quoted as a project. Once launched, maintenance and small improvements can run on your plan’s shared hours.",
      },
      {
        q: "Who owns the code?",
        a: "Your business. Ownership and hand-over are written into the project agreement.",
      },
      {
        q: "What technologies do you use?",
        a: "Mainly React, Next.js, Node.js, Python, Flutter and the major cloud platforms, chosen to suit the project. See our Technology Lab for live demos.",
      },
    ],
    metaTitle: "Custom Software, Websites & Integrations | Devtreez",
    metaDescription:
      "Websites, web and mobile apps, portals and integrations designed and built as scoped projects, then maintained on a managed business-systems plan.",
  },
];

export const getSolution = (slug) => solutions.find((s) => s.slug === slug);
