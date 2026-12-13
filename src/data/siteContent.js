import {
  ClipboardList,
  Compass,
  ListChecks,
  RefreshCcw,
  Search,
  Settings2,
  Activity,
  Bot,
  Car,
  ScanLine,
  ShoppingBag,
  Receipt,
  GraduationCap,
  MessageSquareText,
  Network,
  Target,
  CalendarCheck,
  LayoutDashboard,
  Server,
  Sparkles,
  Heart,
  TrendingUp,
} from "lucide-react";
import { solutions } from "./solutions";
import { serviceCategories, services } from "./globalServices";
import { industries } from "./industries";

// Devtreez Global (international) and Devtreez India experiences share one site.
export const PRIMARY_CTA = { label: "Book a Free Consultation", to: "/book-consultation" };
export const INDIA_CTA = { label: "Get a free Business Systems Review", to: "/book-business-systems-review" };

// Pages that belong to the India experience (subscription plans in INR, compliance coordination).
const INDIA_PREFIXES = ["/india", "/solutions", "/how-it-works", "/who-we-help", "/book-business-systems-review"];
export const isIndiaPath = (pathname = "") => INDIA_PREFIXES.some((p) => pathname === p || pathname.startsWith(`${p}/`));

// Global navigation. Services and Industries open menus.
export const navItems = [
  {
    label: "Services",
    to: "/services",
    children: serviceCategories.map((c) => ({
      label: c.name,
      items: c.services.map((slug) => {
        const s = services.find((x) => x.slug === slug);
        return { label: s.name, to: `/services/${s.slug}` };
      }),
    })),
  },
  { label: "Industries", to: "/industries", children: [{ label: "Industries", items: industries.map((i) => ({ label: i.name, to: `/industries/${i.slug}` })) }] },
  { label: "Pricing", to: "/pricing" },
  { label: "Work", to: "/work" },
  { label: "About", to: "/about" },
];

// India navigation (shown on India pages).
export const indiaNavItems = [
  { label: "India home", to: "/india" },
  { label: "Solutions", to: "/solutions", children: [{ label: "Solutions for Indian SMEs", items: solutions.map((s) => ({ label: s.name, to: `/solutions/${s.slug}` })) }] },
  { label: "Plans", to: "/india/plans" },
  { label: "How it works", to: "/how-it-works" },
  { label: "Who we help", to: "/who-we-help" },
];

// Short operating rhythm used on the home page.
export const rhythm = [
  { icon: Search, title: "Assess", text: "A free review of your current systems, vendors, logins and bottlenecks." },
  { icon: ListChecks, title: "Prioritise", text: "An agreed roadmap: what matters first, who owns it and what fits your plan." },
  { icon: Settings2, title: "Set up / coordinate", text: "We configure, tidy up and coordinate with your vendors and independent professionals." },
  { icon: ClipboardList, title: "Manage", text: "Day-to-day requests handled through one service desk and a transparent task tracker." },
  { icon: RefreshCcw, title: "Review and improve", text: "Regular reviews to measure what changed and choose the next priorities." },
];

// Detailed steps used on /how-it-works.
export const operatingSteps = [
  {
    icon: Compass,
    title: "Free Business Systems Review",
    text: "A 30-minute conversation about how your business runs today: the tools, vendors, logins, deadlines and handoffs that slow you down. You leave with a clear view of the gaps, whether or not you work with us.",
  },
  {
    icon: ListChecks,
    title: "Scope, plan and responsible owners",
    text: "We recommend a plan and write down what it covers: users, systems, response target, recurring outputs and AI allowance. Every workstream gets a named owner on our side and a decision-maker on yours.",
  },
  {
    icon: Settings2,
    title: "Onboarding and first priorities",
    text: "Access is granted in your name, covered systems are documented, and the first priorities from the review are scheduled into your plan’s shared hours.",
  },
  {
    icon: ClipboardList,
    title: "Managed service and task tracking",
    text: "Requests come in by your plan’s channels. Each one is logged in your task tracker with an owner, an estimate and a status, so you can always see what is happening.",
  },
  {
    icon: RefreshCcw,
    title: "Monthly or quarterly improvement review",
    text: "We review what was done, what changed and what’s next, then agree the next set of priorities. Your plan sets the cadence: quarterly on Essential, monthly on Growth and Business Pro.",
  },
];

// Illustrative only: every business is different and timelines depend on scope and approvals.
export const journey = [
  {
    period: "First 30 days",
    title: "Stabilise",
    items: [
      "Access, domains and accounts confirmed in your business’s name",
      "Task tracker and support channels live",
      "Two or three quick wins from the review, such as fixing email deliverability or capturing website leads",
    ],
  },
  {
    period: "Days 31–60",
    title: "Connect",
    items: [
      "Lead capture flowing into one pipeline",
      "Deadline tracker and document checklist in use with your advisers",
      "First AI workflow agreed, with an owner and monitoring",
    ],
  },
  {
    period: "Days 61–90",
    title: "Improve",
    items: [
      "First reporting on enquiries, follow-ups and open tasks",
      "Review of what changed and what to do next",
      "Any larger implementation scoped and quoted for your approval",
    ],
  },
];

export const workingRules = [
  "Every task is prioritised and has an owner.",
  "Every task is either inside your plan’s capacity or approved by you before work starts.",
  "Major implementation, such as new builds, migrations or premium integrations, is scoped and approved separately.",
];

// How Devtreez works with independent professionals and partners.
export const partnerStandard = [
  "You always know who is doing regulated work, what their scope is and what they charge, before they start.",
  "Independent professionals contract with you directly for regulated services such as filings, audits and legal work.",
  "Documents are shared only with the people who need them, through access-controlled folders.",
  "Partner tasks are tracked in the same task tracker as everything else.",
];

export const homeProblem = {
  before: ["Too many vendors", "Too many logins", "Too many handoffs", "Nobody owns the whole picture"],
  after: ["One roadmap", "One service desk", "One accountable team", "Clear scope and capacity"],
};

// Interactive concept demonstrations built in-house with simulated data (not client work).
// Real client projects use the case-study template (docs/CASE_STUDY_TEMPLATE.md) and the label
// "Client project"; never present a concept as client work.
export const CONCEPT_LABEL = "Concept Demonstration – Not a Client Project";

export const projects = [
  {
    slug: "ai-support-copilot",
    label: CONCEPT_LABEL,
    image: "support",
    imageAlt: "Support headset beside a laptop on a desk",
    icon: Bot,
    category: "Generative AI",
    title: "AI Support Copilot",
    description: "An LLM-powered helpdesk assistant that drafts replies, summarises tickets and routes them to the right team.",
    tags: ["LLM", "RAG", "React", "Node.js"],
    gradient: "from-emerald-500/40 via-teal-500/20 to-cyan-500/40",
    challenge: "Support agents spent most of their day answering repetitive questions and manually triaging tickets across teams.",
    solution: "A copilot grounded in the help-centre and order systems that detects intent and sentiment, drafts a reply and routes each ticket automatically.",
    features: ["Intent & sentiment detection", "Grounded reply drafting", "Automatic routing & priority", "Agent-in-the-loop approval"],
    demo: "support-copilot",
    service: "ai-agent-development",
  },
  {
    slug: "connected-fleet-dashboard",
    label: CONCEPT_LABEL,
    image: "fleet",
    imageAlt: "Truck driving along a mountain highway",
    icon: Car,
    category: "Automotive IoT",
    title: "Connected Fleet Dashboard",
    description: "Real-time telematics for vehicle fleets: live tracking, fuel analytics and predictive maintenance alerts.",
    tags: ["IoT", "Maps", "WebSockets", "AWS"],
    gradient: "from-lime-400/40 via-emerald-500/20 to-teal-600/40",
    challenge: "Fleet managers had no live view of vehicles and discovered maintenance issues only after breakdowns.",
    solution: "Vehicles stream telemetry to a cloud pipeline that powers a live map, fuel analytics and predictive maintenance alerts.",
    features: ["Live vehicle tracking", "Speed & fuel telemetry", "Predictive maintenance alerts", "Route efficiency insights"],
    demo: "fleet",
  },
  {
    slug: "diagnostic-imaging-assistant",
    label: CONCEPT_LABEL,
    image: "xray",
    imageAlt: "X-ray images on a light board",
    icon: ScanLine,
    category: "Healthcare AI",
    title: "Diagnostic Imaging Assistant",
    description: "A computer-vision model that flags anomalies in X-rays so radiologists can prioritise urgent cases.",
    tags: ["Computer Vision", "Python", "FastAPI"],
    gradient: "from-cyan-400/40 via-sky-500/20 to-emerald-500/40",
    challenge: "Growing scan volumes meant urgent cases could wait in the same queue as routine ones.",
    solution: "A vision model pre-reads each scan, highlights regions of interest with confidence scores and re-orders the worklist by urgency.",
    features: ["Region-of-interest detection", "Confidence scoring", "Urgency-based worklist", "Radiologist always decides"],
    demo: "imaging",
  },
  {
    slug: "personalised-commerce-platform",
    label: CONCEPT_LABEL,
    image: "ecommerce",
    imageAlt: "Shopper paying online with a card and laptop",
    icon: ShoppingBag,
    category: "E-commerce",
    title: "E-commerce Platform",
    description: "A headless storefront with an AI recommendation engine that tailors every shopper's experience.",
    tags: ["Next.js", "Recommendations", "Stripe"],
    gradient: "from-emerald-400/40 via-lime-400/20 to-yellow-400/30",
    challenge: "Every shopper saw the same catalogue, regardless of what they had browsed or bought.",
    solution: "A recommendation engine learns from each session in real time and re-ranks products on a fast headless storefront.",
    features: ["Real-time behaviour tracking", "Personalised ranking", "Explainable recommendations", "Headless checkout"],
    demo: "commerce",
    service: "ecommerce-development",
  },
  {
    slug: "invoice-automation-suite",
    label: CONCEPT_LABEL,
    image: "finance-docs",
    imageAlt: "Invoices and tax forms with a calculator",
    icon: Receipt,
    category: "Fintech",
    title: "Invoice Automation Suite",
    description: "Document AI that reads invoices, extracts line items and reconciles them against payments automatically.",
    tags: ["Document AI", "OCR", "PostgreSQL"],
    gradient: "from-teal-400/40 via-cyan-500/20 to-indigo-500/30",
    challenge: "Finance teams keyed invoice data by hand and chased mismatches between invoices and payments.",
    solution: "Document AI extracts every field and line item, then reconciles totals against payment records and flags exceptions.",
    features: ["Field & line-item extraction", "Confidence-scored output", "Automatic reconciliation", "Exception flagging"],
    demo: "invoice",
  },
  {
    slug: "adaptive-learning-app",
    label: CONCEPT_LABEL,
    image: "elearning",
    imageAlt: "Student taking notes while studying",
    icon: GraduationCap,
    category: "EdTech",
    title: "AI-Powered Learning Management System",
    description: "Web and mobile learning platform with an AI tutor that adapts lessons to each student's pace.",
    tags: ["Flutter", "AI Tutor", "Firebase"],
    gradient: "from-green-400/40 via-emerald-500/20 to-cyan-400/40",
    challenge: "One-size-fits-all lessons left some students bored and others behind.",
    solution: "An adaptive engine adjusts difficulty after every answer while an AI tutor gives hints instead of answers.",
    features: ["Difficulty that adapts per answer", "AI tutor hints", "Mastery tracking", "Web & mobile"],
    demo: "learning",
    service: "custom-software-development",
  },

  {
    slug: "ai-lead-management-system",
    label: CONCEPT_LABEL,
    image: "meeting",
    imageAlt: "Sales team reviewing a pipeline in a meeting",
    icon: Target,
    category: "AI Automation",
    title: "AI Lead Management System",
    description: "An inbox that scores every enquiry, explains why, and suggests the next step for the sales team.",
    tags: ["AI scoring", "React", "Node.js", "CRM API"],
    challenge: "Enquiries arrive by web form, email and WhatsApp, and the best ones wait in the same queue as the rest.",
    solution: "Each new lead is scored on buying signals such as budget, urgency and fit, with the reasons shown, then routed with a suggested reply.",
    features: ["Multi-channel lead inbox", "Explainable lead scores", "Suggested next actions", "Hand-off to the right salesperson"],
    demo: "lead-management",
    service: "ai-automation",
  },
  {
    slug: "ai-appointment-booking-system",
    label: CONCEPT_LABEL,
    image: "office",
    imageAlt: "Bright office with a reception area",
    icon: CalendarCheck,
    category: "AI Automation",
    title: "AI Appointment Booking System",
    description: "Time-zone-aware booking with automatic confirmations, reminders and an AI summary for the host.",
    tags: ["Scheduling", "Time zones", "WhatsApp", "Email"],
    challenge: "Appointments booked by phone and email cause back-and-forth, time-zone mistakes and no-shows.",
    solution: "Customers pick a slot shown in their own time zone; confirmations, reminders and a short AI summary of their answers are sent automatically.",
    features: ["Slots in the visitor’s time zone", "Service-based durations", "Automatic confirmations and reminders", "Host briefing summary"],
    demo: "appointment",
    service: "ai-agent-development",
  },
  {
    slug: "custom-crm-dashboard",
    label: CONCEPT_LABEL,
    image: "data",
    imageAlt: "Dashboard charts on a screen",
    icon: LayoutDashboard,
    category: "Custom Software",
    title: "Custom CRM Dashboard",
    description: "A pipeline board with live KPIs: pipeline value, win rate and deals by owner, designed around one team’s process.",
    tags: ["React", "PostgreSQL", "Dashboards", "REST API"],
    challenge: "Managers can’t see the pipeline without asking each salesperson or rebuilding a spreadsheet.",
    solution: "A custom CRM with the team’s own stages and owners, where every stage change updates the KPIs instantly.",
    features: ["Custom pipeline stages", "Live KPIs", "Filter by owner", "Keyboard-friendly stage moves"],
    demo: "crm-dashboard",
    service: "crm-development",
  },
];

// The six featured concept demonstrations, in display order.
export const FEATURED_PROJECT_SLUGS = [
  "ai-support-copilot",
  "ai-lead-management-system",
  "ai-appointment-booking-system",
  "custom-crm-dashboard",
  "adaptive-learning-app",
  "personalised-commerce-platform",
];
export const featuredProjects = FEATURED_PROJECT_SLUGS.map((slug) => projects.find((p) => p.slug === slug));
export const otherProjects = projects.filter((p) => !FEATURED_PROJECT_SLUGS.includes(p.slug));


export const techDemos = [
  {
    key: "sentiment",
    icon: MessageSquareText,
    title: "Sentiment Analysis",
    category: "Natural Language Processing",
    description: "Type any customer message and watch an NLP model score its tone word by word.",
  },
  {
    key: "neural-net",
    icon: Network,
    title: "Neural Network Visualiser",
    category: "Machine Learning",
    description: "Adjust customer signals and see how a neural network turns them into a churn prediction.",
  },
  {
    key: "autoscaling",
    icon: Server,
    title: "Cloud Auto-Scaling",
    category: "Cloud & DevOps",
    description: "Push traffic up and down and watch the cluster add and remove servers to hold latency steady.",
  },
  {
    key: "live-analytics",
    icon: Activity,
    title: "Real-Time Anomaly Detection",
    category: "Data & Analytics",
    description: "A live metrics stream with statistical anomaly detection flagging unusual spikes as they happen.",
  },
];

export const techStack = [
  "React",
  "Next.js",
  "TypeScript",
  "Node.js",
  "Python",
  "TensorFlow",
  "PyTorch",
  "OpenAI",
  "Claude",
  "LangChain",
  "Hugging Face",
  "AWS",
  "Azure",
  "Google Cloud",
  "Docker",
  "Kubernetes",
  "Flutter",
  "Firebase",
  "PostgreSQL",
  "MongoDB",
];

export const techCategories = [
  { title: "AI & Machine Learning", items: ["PyTorch", "TensorFlow", "scikit-learn", "OpenAI", "Claude", "LangChain", "Hugging Face"] },
  { title: "Frontend", items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Three.js"] },
  { title: "Backend", items: ["Node.js", "Python", "FastAPI", "Go", "GraphQL"] },
  { title: "Mobile", items: ["Flutter", "React Native", "Swift", "Kotlin"] },
  { title: "Cloud & DevOps", items: ["AWS", "Azure", "Google Cloud", "Docker", "Kubernetes", "Terraform"] },
  { title: "Data", items: ["PostgreSQL", "MongoDB", "BigQuery", "Kafka", "Snowflake", "Firebase"] },
];

export const values = [
  { icon: Sparkles, title: "Curiosity", text: "We stay on the frontier of AI so our clients don't have to." },
  { icon: Heart, title: "Ownership", text: "We treat every product as if it were our own company on the line." },
  { icon: TrendingUp, title: "Impact", text: "We measure success by the outcomes we create, not the hours we log." },
];

export const contactInfo = {
  phone: "+91 87078 78731",
  phoneHref: "tel:+918707878731",
  email: "hello@devtreez.com",
  emailHref: "mailto:hello@devtreez.com",
  address: "New Delhi, India",
  mapHref: "https://www.google.com/maps/search/?api=1&query=New+Delhi%2C+India",
  // Set to true only once the WhatsApp Business number/account has been verified by the owner.
  whatsappEnabled: false,
  whatsappHref: "https://wa.me/918707878731?text=" + encodeURIComponent("Hi Devtreez, I'd like to know more about your business systems plans."),
};
