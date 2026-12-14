import { ClipboardList, Compass, Hammer, LifeBuoy, Rocket } from "lucide-react";

// Shared copy for the global experience. Honest by design: no invented clients, results,
// offices, certifications or partnerships.

export const deliveryProcess = [
  { icon: Compass, title: "Discover", text: "A free consultation and, for larger projects, a short paid discovery to understand your goals, users and constraints." },
  { icon: ClipboardList, title: "Plan", text: "A written proposal with scope, milestones, price, timeline and what’s excluded, so you know exactly what you’re buying." },
  { icon: Hammer, title: "Build", text: "Work in short milestones with regular demos, a shared task board and a single point of contact." },
  { icon: Rocket, title: "Launch", text: "Testing, deployment to your accounts, handover documentation and training for your team." },
  { icon: LifeBuoy, title: "Support", text: "A warranty period after launch, then optional monthly maintenance or managed services." },
];

export const deliveryPrinciples = [
  { title: "Remote-first, across time zones", text: "We’re based in India and work with clients worldwide by video call, email and shared project boards. Calls are scheduled to suit your time zone." },
  { title: "Written scope before work starts", text: "Every project starts with a proposal that lists deliverables, milestones, price and exclusions. Changes are agreed in writing first." },
  { title: "You own the work", text: "Code, designs and data belong to you, and accounts are set up in your name wherever possible." },
  { title: "Transparent communication", text: "Regular updates, demos at each milestone and honest advice, including when a simpler or cheaper option will do." },
];

export const howToWorkWithUs = [
  "Book a free consultation, or send a project brief through the contact form.",
  "We reply within one business day and schedule a call in your time zone.",
  "You receive a written proposal with scope, price, timeline and billing currency.",
  "Work starts after you approve the proposal; milestones are invoiced as agreed.",
];

export const globalFaqs = [
  { q: "What is Devtreez?", a: "Devtreez is a remote-first technology company based in New Delhi, India. It builds websites, e-commerce stores, AI automation, AI agents, custom CRMs, business software and mobile apps for businesses worldwide, and offers monthly business-systems plans for Indian SMEs. The website is devtreez.com." },
  { q: "Where is Devtreez based?", a: "Devtreez is a remote-first technology company based in New Delhi, India. We work with businesses worldwide remotely; we don’t have offices outside India." },
  { q: "How does pricing work?", a: "Prices on this site are indicative starting prices in US dollars. After a consultation we send a written quotation with the final scope and price. Third-party costs such as hosting, licences, AI usage and ad spend are separate." },
  { q: "Can I see prices in my currency?", a: "Yes, use the currency selector. Converted amounts are approximate and based on daily exchange rates; the billing currency is confirmed in your proposal and invoice." },
  { q: "How do you work with clients in other time zones?", a: "We agree regular check-in times that overlap with your working day and keep a shared project board and written updates, so you always know where things stand." },
  { q: "Who owns the code and designs?", a: "You do. Ownership is written into the agreement and transfers to you as milestones are paid." },
  { q: "What happens after launch?", a: "Every project includes a warranty period for fixes. After that you can choose monthly maintenance, managed IT or ongoing development." },
];

export const pricingFaqs = [
  { q: "Are these fixed prices?", a: "No. They are indicative starting prices. Your final price depends on scope and requirements and is confirmed in a written quotation before any work starts." },
  { q: "What isn’t included?", a: "Third-party costs: domains, hosting, software licences, payment gateway fees, AI model and API usage, messaging fees and advertising spend. These are billed by the providers or passed through at cost, and listed in your quotation." },
  { q: "Which currency will I be billed in?", a: "The currency selector is for display only. Your proposal and invoice state the billing currency (usually USD for international clients and INR for clients in India). Taxes are applied as required." },
  { q: "How are payments structured?", a: "Projects are usually invoiced in milestones, for example a deposit, mid-project and on delivery. Monthly services are invoiced monthly in advance. Details are in your proposal." },
  { q: "Do you offer monthly plans for Indian businesses?", a: "Yes. Devtreez India offers monthly business-systems plans in INR for Indian SMEs. See the India plans on this page." },
  { q: "Can you work within a fixed budget?", a: "Often, yes. Tell us your budget in the consultation and we’ll suggest what can be delivered within it, or a phased approach." },
];

// Commitments shown on every global service page. Each one restates terms already in the FAQs and
// proposals above; nothing here is a new promise.
export const workingTerms = [
  { title: "Written price before work starts", text: "A proposal with scope, milestones, price, timeline and exclusions. Changes are agreed in writing first." },
  { title: "Pay in milestones", text: "Usually a deposit, mid-project and on delivery, with a demo at each milestone so you see progress before you pay the next stage." },
  { title: "You own the code and data", text: "Ownership of code, designs and data is written into the agreement and transfers as milestones are paid. Accounts are set up in your name wherever possible." },
  { title: "Reply within one business day", text: "Every enquiry gets a reply from the team within one business day, and calls are scheduled in your time zone." },
  { title: "Confidentiality on request", text: "We’re happy to sign a mutual NDA before you share sensitive project details." },
  { title: "Running costs listed upfront", text: "Hosting, licences, AI usage and messaging fees are listed in your quotation and billed by the providers." },
];
