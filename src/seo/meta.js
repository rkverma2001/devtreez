import { contactInfo, projects } from "../data/siteContent";
import { solutions } from "../data/solutions";
import { homeFaqs, planFaqs, plans } from "../data/plans";
import { services, tiers } from "../data/globalServices";
import { industries } from "../data/industries";
import { activeSocialLinks } from "../data/social";
import { globalFaqs, pricingFaqs } from "../data/globalContent";
import { guides } from "../data/guides";

export const SITE_URL = "https://www.devtreez.com";
export const SITE_NAME = "Devtreez";
const OG_IMAGE = `${SITE_URL}/images/og-image.png`;

// Date of the last content change, used as <lastmod> in the sitemap. Update when a page changes.
const UPDATED = "2026-12-14";
const INDIA_UPDATED = "2026-12-13";

const ORG_ID = `${SITE_URL}/#organization`;
const WORLDWIDE = ["Worldwide", { "@type": "Country", name: "United States" }, { "@type": "Country", name: "United Kingdom" }, { "@type": "Country", name: "Canada" }, { "@type": "Country", name: "Australia" }, { "@type": "Country", name: "United Arab Emirates" }, { "@type": "Country", name: "India" }];

// Only facts that are verifiable: name, site, logo, contact details and city. No ratings, reviews,
// awards, offices or partnerships.
const organization = {
  "@type": ["Organization", "ProfessionalService"],
  "@id": ORG_ID,
  name: SITE_NAME,
  legalName: SITE_NAME,
  alternateName: ["Devtreez Global", "Devtreez India", "devtreez.com", "Dev Treez"],
  url: SITE_URL,
  logo: { "@type": "ImageObject", url: `${SITE_URL}/images/icon-512.png`, width: 512, height: 512 },
  image: OG_IMAGE,
  slogan: "Build Smarter. Automate Faster. Scale Without Limits.",
  description:
    "Remote-first technology company based in India that helps businesses worldwide build digital products, automate operations with AI and scale through software.",
  email: contactInfo.email,
  telephone: "+91-8707878731",
  address: { "@type": "PostalAddress", addressLocality: "New Delhi", addressRegion: "Delhi", addressCountry: "IN" },
  areaServed: WORLDWIDE,
  knowsAbout: ["Website development", "E-commerce development", "AI automation", "AI agents", "Retrieval-augmented generation (RAG)", "Custom CRM development", "Custom software development", "SaaS development", "Mobile app development", "Digital marketing and SEO", "Managed IT services"],
  // Official profiles from data/social.js (only those with a URL).
  sameAs: activeSocialLinks.map((s) => s.url),
  contactPoint: [{ "@type": "ContactPoint", contactType: "sales", telephone: "+91-8707878731", email: contactInfo.email, areaServed: "Worldwide", availableLanguage: ["English", "Hindi"] }],
};

const website = {
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  name: SITE_NAME,
  alternateName: ["Devtreez Global", "devtreez.com"],
  url: SITE_URL,
  inLanguage: "en",
  publisher: { "@id": ORG_ID },
};

const breadcrumbs = (items) => ({
  "@type": "BreadcrumbList",
  itemListElement: items.map(([name, path], i) => ({
    "@type": "ListItem",
    position: i + 1,
    name,
    item: `${SITE_URL}${path}`,
  })),
});

const faqPage = (faqs) => ({
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
});

const amount = (text) => Number(String(text).replace(/[^\d]/g, ""));

// Starting-price offer in canonical USD. "+"/from prices use minPrice.
const usdOffer = (t, url) => ({
  "@type": "Offer",
  name: t.name,
  priceCurrency: "USD",
  url,
  priceSpecification: {
    "@type": t.unit ? "UnitPriceSpecification" : "PriceSpecification",
    priceCurrency: "USD",
    minPrice: t.basePrice,
    ...(t.unit ? { unitText: "MONTH" } : {}),
    valueAddedTaxIncluded: false,
  },
});

// India plans: Service + Offer in INR. Custom is quoted after discovery, so it has no Offer price.
const indiaPlansService = {
  "@type": "Service",
  name: "Devtreez India managed business-systems plans",
  serviceType: "Managed business systems",
  provider: { "@id": ORG_ID },
  areaServed: { "@type": "Country", name: "India" },
  url: `${SITE_URL}/india/plans`,
  offers: plans
    .filter((p) => p.monthlyPrice && p.annualPrice)
    .flatMap((p) =>
      [
        [`${p.name} (monthly)`, p.monthlyPrice, "MONTH"],
        [`${p.name} (annual, paid upfront)`, p.annualPrice, "ANN"],
      ].map(([name, price, unitText]) => ({
        "@type": "Offer",
        name,
        priceCurrency: "INR",
        price: amount(price),
        priceSpecification: { "@type": "UnitPriceSpecification", price: amount(price), priceCurrency: "INR", unitText, valueAddedTaxIncluded: false },
        url: `${SITE_URL}/india/plans`,
      }))
    ),
};

const pages = {
  "/": {
    title: "Devtreez | AI Automation & Custom Software Development Company",
    description:
      "Build smarter, automate faster and scale without limits. Devtreez builds websites, apps, CRMs, AI agents and automation for businesses worldwide, remotely from India.",
    schema: [faqPage(globalFaqs)],
  },
  "/services": {
    title: "Services: Web, AI Automation, Custom Software & Mobile Apps | Devtreez",
    description:
      "Website and e-commerce development, AI automation and agents, custom CRM and software, mobile apps, digital marketing and managed IT, with clear starting prices in USD.",
    crumbs: [["Services", "/services"]],
  },
  "/industries": {
    title: "Industry Solutions: Software & AI Automation by Industry | Devtreez",
    description:
      "Software, AI and automation for education, real estate, healthcare administration, retail, professional services, finance, recruitment and logistics.",
    crumbs: [["Industries", "/industries"]],
  },
  "/pricing": {
    title: "Pricing: Websites from $499, AI Automation from $499 | Devtreez",
    description:
      "Indicative starting prices in USD for websites, e-commerce, AI automation, AI agents, CRMs, apps and managed services, viewable in 12 currencies, plus India plans in INR.",
    crumbs: [["Pricing", "/pricing"]],
    schema: [faqPage(pricingFaqs)],
  },
  "/work": {
    title: "Work & Demos: AI and Software Concept Demonstrations | Devtreez",
    description:
      "Interactive concept demonstrations: AI support agent, AI lead management, appointment booking, CRM dashboard, AI learning platform and e-commerce. Not client projects.",
    crumbs: [["Work & demos", "/work"]],
  },
  "/technology-lab": {
    title: "Technology Lab: Interactive AI, Data & Cloud Demos | Devtreez",
    description:
      "In-browser concept demos of sentiment analysis, neural networks, cloud auto-scaling and anomaly detection, plus the tools we work with.",
    crumbs: [
      ["Work & demos", "/work"],
      ["Technology lab", "/technology-lab"],
    ],
  },
  "/about": {
    title: "About Devtreez: Remote-First Technology Partner Based in India",
    description:
      "Devtreez is a founder-led, remote-first technology company in New Delhi building digital products, AI automation and custom software for businesses worldwide.",
    crumbs: [["About", "/about"]],
  },
  "/contact": {
    title: "Contact Devtreez: Start Your Software or AI Project",
    description:
      "Send your project details: service, budget, timeline and goals. We reply within one business day and can schedule a call in your time zone.",
    crumbs: [["Contact", "/contact"]],
  },
  "/book-consultation": {
    title: "Book a Free Consultation | Devtreez",
    description:
      "Book a free 20–30 minute video consultation about your website, app, software or AI automation project, scheduled in your time zone.",
    crumbs: [["Book a consultation", "/book-consultation"]],
  },
  "/guides": {
    title: "Buyer Guides: Custom Software & AI Automation Costs | Devtreez",
    description:
      "Plain-language guides to what custom CRMs and AI automation cost, what drives the price and when an off-the-shelf tool is the better choice.",
    crumbs: [["Guides", "/guides"]],
  },
  "/india": {
    title: "Devtreez India: Managed Business Systems for Indian SMEs",
    description:
      "Monthly business-systems plans for Indian SMEs in INR: business-setup coordination, managed IT and email, CRM, digital growth, website care and AI automation.",
    crumbs: [["India", "/india"]],
    schema: [faqPage(homeFaqs)],
    updated: INDIA_UPDATED,
  },
  "/india/plans": {
    title: "Devtreez India Plans: From ₹4,999/month | Devtreez",
    description:
      "Essential ₹4,999, Growth ₹9,999 and Business Pro ₹19,999 a month, or Custom from ₹30,000, for SMEs in India. Annual: 12 months for the price of 10. GST extra.",
    crumbs: [["India", "/india"], ["Plans", "/india/plans"]],
    schema: [indiaPlansService, faqPage(planFaqs)],
    updated: INDIA_UPDATED,
  },
  "/solutions": {
    title: "Devtreez India Solutions: Six Connected Business Systems",
    description:
      "For Indian SMEs: business launch and compliance coordination, managed IT and email, CRM and operations, digital growth, AI automation and custom software, under one plan.",
    crumbs: [["India", "/india"], ["Solutions", "/solutions"]],
  },
  "/how-it-works": {
    title: "How Devtreez India Works: Assess, Prioritise, Manage, Review",
    description:
      "The monthly operating rhythm behind Devtreez India plans: free review, agreed scope and owners, onboarding, a managed service desk and regular improvement reviews.",
    crumbs: [["India", "/india"], ["How it works", "/how-it-works"]],
  },
  "/who-we-help": {
    title: "Who Devtreez India Helps: Distributors, Manufacturers & SMEs",
    description:
      "Managed business systems for Indian distributors, manufacturers, professional-services firms, retail and e-commerce businesses and growing local SMEs.",
    crumbs: [["India", "/india"], ["Who we help", "/who-we-help"]],
  },
  "/book-business-systems-review": {
    title: "Book a Free Business Systems Review (India) | Devtreez",
    description:
      "For Indian SMEs: request a free 30-minute review of your tools, vendors and bottlenecks. Tell us the times that suit you and we’ll confirm within one business day.",
    crumbs: [["India", "/india"], ["Book a review", "/book-business-systems-review"]],
  },
  "/privacy": { title: "Privacy Policy | Devtreez", description: "How Devtreez collects, uses and protects the details you send us." },
  "/terms": { title: "Terms of Service | Devtreez", description: "The terms that apply to the Devtreez website, pricing, plan scope, regulated services and AI features." },
  "/cookies": { title: "Cookie Policy | Devtreez", description: "How the Devtreez website uses cookies and local storage, and how to change your analytics choice." },
};

for (const sv of services) {
  const url = `${SITE_URL}/services/${sv.slug}`;
  pages[`/services/${sv.slug}`] = {
    title: sv.metaTitle,
    description: sv.metaDescription,
    crumbs: [
      ["Services", "/services"],
      [sv.name, `/services/${sv.slug}`],
    ],
    schema: [
      {
        "@type": "Service",
        name: sv.name,
        serviceType: sv.name,
        description: sv.metaDescription,
        url,
        provider: { "@id": ORG_ID },
        areaServed: WORLDWIDE,
        offers: sv.tiers.map((id) => usdOffer(tiers[id], url)),
      },
      faqPage(sv.faqs),
    ],
  };
}

for (const ind of industries) {
  pages[`/industries/${ind.slug}`] = {
    title: ind.metaTitle,
    description: ind.metaDescription,
    crumbs: [
      ["Industries", "/industries"],
      [ind.name, `/industries/${ind.slug}`],
    ],
  };
}

for (const s of solutions) {
  pages[`/solutions/${s.slug}`] = {
    title: s.metaTitle,
    description: s.metaDescription,
    crumbs: [
      ["India", "/india"],
      ["Solutions", "/solutions"],
      [s.name, `/solutions/${s.slug}`],
    ],
    schema: [
      {
        "@type": "Service",
        name: s.name,
        description: s.metaDescription,
        url: `${SITE_URL}/solutions/${s.slug}`,
        provider: { "@id": ORG_ID },
        areaServed: { "@type": "Country", name: "India" },
      },
      faqPage(s.faqs),
    ],
  };
}

for (const g of guides) {
  const url = `${SITE_URL}/guides/${g.slug}`;
  pages[`/guides/${g.slug}`] = {
    title: g.metaTitle,
    description: g.metaDescription,
    crumbs: [
      ["Guides", "/guides"],
      [g.title, `/guides/${g.slug}`],
    ],
    schema: [
      {
        "@type": "Article",
        headline: g.title,
        description: g.metaDescription,
        url,
        mainEntityOfPage: url,
        inLanguage: "en",
        dateModified: UPDATED,
        author: { "@id": ORG_ID },
        publisher: { "@id": ORG_ID },
      },
      faqPage(g.faqs),
    ],
  };
}

for (const p of projects) {
  pages[`/projects/${p.slug}`] = {
    title: `${p.title}: Concept Demonstration | Devtreez`,
    description: `${p.description} A concept demonstration built with simulated data; not a client project.`,
    crumbs: [
      ["Work & demos", "/work"],
      [p.title, `/projects/${p.slug}`],
    ],
  };
}

for (const path of Object.keys(pages)) pages[path].updated ??= UPDATED;

const notFound = {
  title: "Page Not Found | Devtreez",
  description: "The page you’re looking for doesn’t exist.",
  noindex: true,
};

// Pre-rendered but kept out of search results and the sitemap.
const privatePages = {
  "/admin": { title: "Admin | Devtreez", description: "Devtreez administration.", noindex: true },
  "/careers": {
    title: "Careers | Devtreez",
    description: "Hiring updates from Devtreez.",
    noindex: true,
  },
};

/** Every indexable route, used for pre-rendering and the sitemap. */
export const routes = Object.keys(pages);

/** Routes that are pre-rendered but not indexed or listed in the sitemap. */
export const privateRoutes = Object.keys(privatePages);

export function getPageMeta(pathname) {
  const path = pathname !== "/" ? pathname.replace(/\/+$/, "") : "/";
  if (privatePages[path]) return { ...privatePages[path], path, url: `${SITE_URL}${path}`, jsonLd: null };
  const page = pages[path];
  if (!page) return { ...notFound, path, url: `${SITE_URL}${path}`, jsonLd: null };

  const url = `${SITE_URL}${path}`;
  const graph = [organization, website, ...(page.schema ?? [])];
  if (page.crumbs) graph.push(breadcrumbs([["Home", "/"], ...page.crumbs]));

  return {
    ...page,
    path,
    url,
    jsonLd: { "@context": "https://schema.org", "@graph": graph },
  };
}

/** Head tags for a page, as plain objects so both the browser and the pre-renderer can use them. */
// Optional Google Search Console verification token (VITE_GSC_VERIFICATION, a public value).
const GSC_TOKEN = import.meta.env.VITE_GSC_VERIFICATION;

export function getHeadTags(meta) {
  return [
    ...(GSC_TOKEN ? [{ tag: "meta", key: "name", attrs: { name: "google-site-verification", content: GSC_TOKEN } }] : []),
    { tag: "meta", key: "name", attrs: { name: "description", content: meta.description } },
    { tag: "meta", key: "name", attrs: { name: "robots", content: meta.noindex ? "noindex, follow" : "index, follow, max-image-preview:large" } },
    ...(meta.noindex ? [] : [{ tag: "link", key: "rel", attrs: { rel: "canonical", href: meta.url } }]),
    { tag: "meta", key: "property", attrs: { property: "og:type", content: "website" } },
    { tag: "meta", key: "property", attrs: { property: "og:site_name", content: SITE_NAME } },
    { tag: "meta", key: "property", attrs: { property: "og:locale", content: "en_US" } },
    { tag: "meta", key: "property", attrs: { property: "og:title", content: meta.title } },
    { tag: "meta", key: "property", attrs: { property: "og:description", content: meta.description } },
    { tag: "meta", key: "property", attrs: { property: "og:url", content: meta.url } },
    { tag: "meta", key: "property", attrs: { property: "og:image", content: OG_IMAGE } },
    { tag: "meta", key: "property", attrs: { property: "og:image:width", content: "1200" } },
    { tag: "meta", key: "property", attrs: { property: "og:image:height", content: "630" } },
    { tag: "meta", key: "property", attrs: { property: "og:image:alt", content: "Devtreez logo" } },
    { tag: "meta", key: "name", attrs: { name: "twitter:card", content: "summary_large_image" } },
    { tag: "meta", key: "name", attrs: { name: "twitter:title", content: meta.title } },
    { tag: "meta", key: "name", attrs: { name: "twitter:description", content: meta.description } },
    { tag: "meta", key: "name", attrs: { name: "twitter:image", content: OG_IMAGE } },
  ];
}

// Plain-text summaries for AI answer engines (llms.txt convention), generated from the same data as the site.
const money = (t) => `${t.baseCurrency === "USD" ? "$" : ""}${t.basePrice.toLocaleString("en-US")}${t.plus ? "+" : ""}${t.unit ?? ""}`;

export function buildLlmsTxt({ full = false } = {}) {
  const lines = [
    "# Devtreez",
    "",
    "> Devtreez (devtreez.com) is a remote-first technology company based in New Delhi, India. It builds websites, e-commerce stores, AI automation, AI agents, custom CRMs, business software and mobile apps for businesses worldwide, and offers monthly business-systems plans for Indian SMEs.",
    "",
    "Key facts:",
    `- Website: ${SITE_URL}`,
    `- Email: ${contactInfo.email}`,
    `- Phone: ${contactInfo.phone}`,
    "- Location: New Delhi, India (remote-first; no offices outside India)",
    "- Serves: clients worldwide, including the US, UK, Canada, Australia, the UAE and India",
    "- Pricing: indicative starting prices in USD; final price confirmed in a written quotation. India plans are billed in INR.",
    "- Free consultation: " + SITE_URL + "/book-consultation",
    "",
    "## Services",
    ...services.map((s) => {
      const from = s.tiers.map((id) => tiers[id]).filter(Boolean)[0];
      return `- [${s.name}](${SITE_URL}/services/${s.slug})${from ? `: from ${money(from)}` : ""}. ${s.metaDescription ?? ""}`.trim();
    }),
    "",
    "## Industries",
    ...industries.map((i) => `- [${i.name}](${SITE_URL}/industries/${i.slug})`),
    "",
    "## Key pages",
    `- [Pricing](${SITE_URL}/pricing): starting prices for every service, viewable in 12 currencies`,
    `- [Work and demos](${SITE_URL}/work): interactive concept demonstrations (not client projects)`,
    ...guides.map((g) => `- [${g.title}](${SITE_URL}/guides/${g.slug}): ${g.metaDescription}`),
    `- [About](${SITE_URL}/about)`,
    `- [Devtreez India](${SITE_URL}/india) and [India plans](${SITE_URL}/india/plans): monthly plans in INR`,
    `- [Contact](${SITE_URL}/contact)`,
  ];
  if (full) {
    lines.push("", "## Starting prices (USD, indicative)");
    for (const t of Object.values(tiers)) lines.push(`- ${t.name}: from ${money(t)}. ${t.description} Includes: ${t.deliverables.join("; ")}.`);
    lines.push("", "## Frequently asked questions");
    for (const f of [...globalFaqs, ...pricingFaqs]) lines.push(`### ${f.q}`, f.a, "");
    for (const s of services) {
      lines.push(`## ${s.name}`, s.intro, "", "Deliverables: " + s.deliverables.join("; ") + ".", "");
      for (const f of s.faqs ?? []) lines.push(`### ${f.q}`, f.a, "");
    }
  } else {
    lines.push("", "## Optional", `- [Full details for AI assistants](${SITE_URL}/llms-full.txt): every price, service and FAQ in plain text`);
  }
  return lines.join("\n") + "\n";
}
