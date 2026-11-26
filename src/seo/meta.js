import { contactInfo, projects } from "../data/siteContent";
import { solutions } from "../data/solutions";
import { homeFaqs, planFaqs, plans } from "../data/plans";

export const SITE_URL = "https://www.devtreez.com";
export const SITE_NAME = "Devtreez";
const OG_IMAGE = `${SITE_URL}/images/og-image.png`;

// Date of the last content change, used as <lastmod> in the sitemap. Update when a page changes.
const UPDATED = "2026-11-24";

const ORG_ID = `${SITE_URL}/#organization`;

// Only facts that are verifiable: name, site, logo, contact details and city. No ratings, reviews or awards.
const organization = {
  "@type": ["Organization", "ProfessionalService"],
  "@id": ORG_ID,
  name: SITE_NAME,
  url: SITE_URL,
  logo: `${SITE_URL}/images/icon-512.png`,
  image: OG_IMAGE,
  description:
    "Managed business-systems partner for SMEs in India and worldwide: business-setup coordination, managed IT, CRM, digital growth, custom software and practical AI automation.",
  email: contactInfo.email,
  telephone: "+91-8707878731",
  address: { "@type": "PostalAddress", addressLocality: "New Delhi", addressRegion: "Delhi", addressCountry: "IN" },
  areaServed: [{ "@type": "Country", name: "India" }, "Worldwide"],
  contactPoint: [{ "@type": "ContactPoint", contactType: "sales", telephone: "+91-8707878731", email: contactInfo.email, areaServed: ["IN", "Worldwide"] }],
};

const website = {
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  name: SITE_NAME,
  url: SITE_URL,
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

// Service + Offer for the managed plans, in INR (India) and USD (international). Prices exclude tax.
const plansService = {
  "@type": "Service",
  name: "Managed business systems plans",
  serviceType: "Managed business systems",
  provider: { "@id": ORG_ID },
  areaServed: [{ "@type": "Country", name: "India" }, "Worldwide"],
  url: `${SITE_URL}/pricing`,
  offers: plans
    // Custom is quoted after discovery, so it has no fixed Offer price.
    .filter((p) => p.monthlyPrice && p.annualPrice)
    .flatMap((p) =>
      [
        ["INR", p.monthlyPrice, p.annualPrice, "India"],
        ["USD", p.usd.monthlyPrice, p.usd.annualPrice, "international"],
      ].flatMap(([currency, monthly, annual, market]) =>
        [
          [`${p.name} (monthly, ${market})`, monthly, "MONTH"],
          [`${p.name} (annual, paid upfront, ${market})`, annual, "ANN"],
        ].map(([name, price, unitText]) => ({
          "@type": "Offer",
          name,
          priceCurrency: currency,
          price: amount(price),
          priceSpecification: { "@type": "UnitPriceSpecification", price: amount(price), priceCurrency: currency, unitText, valueAddedTaxIncluded: false },
          url: `${SITE_URL}/pricing`,
        }))
      )
    ),
};

const pages = {
  "/": {
    title: "Managed Business Services, IT & AI Automation for SMEs | Devtreez",
    description:
      "One partner for business setup coordination, managed IT, CRM, digital growth, software and practical AI automation for growing SMEs in India and worldwide.",
    schema: [faqPage(homeFaqs)],
  },
  "/solutions": {
    title: "Solutions: Six Connected Business Systems for SMEs | Devtreez",
    description:
      "Business launch and compliance coordination, managed IT and email, CRM and operations, digital growth, AI automation and custom software, under one plan.",
    crumbs: [["Solutions", "/solutions"]],
  },
  "/pricing": {
    title: "Plans & Pricing: Managed Business Systems from ₹4,999 or $99/month | Devtreez",
    description:
      "India: Essential ₹4,999, Growth ₹9,999, Business Pro ₹19,999 a month. International: $99, $199, $399. Custom from ₹30,000 or $599. Annual: 12 months for the price of 10.",
    crumbs: [["Pricing", "/pricing"]],
    schema: [plansService, faqPage(planFaqs)],
  },
  "/how-it-works": {
    title: "How It Works: Assess, Prioritise, Manage, Review | Devtreez",
    description:
      "A practical monthly operating rhythm: free review, agreed scope and owners, onboarding, a managed service desk with task tracking, and regular improvement reviews.",
    crumbs: [["How it works", "/how-it-works"]],
  },
  "/who-we-help": {
    title: "Who We Help: Growing SMEs in India and Worldwide | Devtreez",
    description:
      "Managed business systems for distributors, manufacturers, professional-services firms, retail and e-commerce businesses and growing SMEs in India and worldwide.",
    crumbs: [["Who we help", "/who-we-help"]],
  },
  "/work": {
    title: "Work & Demos: Interactive AI and Software Demos | Devtreez",
    description:
      "Try clearly labelled interactive concept demos of AI support, document automation, dashboards and commerce, built in-house to show our engineering approach.",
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
    title: "About Devtreez: A Technical Partner for Growing Businesses",
    description:
      "Devtreez is a New Delhi technology company that sets up, runs and improves business systems for growing SMEs in India and worldwide, with a clear partner-working standard.",
    crumbs: [["About", "/about"]],
  },
  "/contact": {
    title: "Contact Devtreez: Tell Us What’s Slowing Your Growth",
    description:
      "Tell us about your business, tools and bottlenecks. We reply within one business day with next steps for a free Business Systems Review.",
    crumbs: [["Contact", "/contact"]],
  },
  "/book-business-systems-review": {
    title: "Book a Free Business Systems Review | Devtreez",
    description:
      "Request a free 30-minute review of your tools, vendors and bottlenecks. Tell us the times that suit you and we’ll confirm within one business day.",
    crumbs: [["Book a review", "/book-business-systems-review"]],
  },
  "/privacy": { title: "Privacy Policy | Devtreez", description: "How Devtreez collects, uses and protects the details you send us." },
  "/terms": { title: "Terms of Service | Devtreez", description: "The terms that apply to the Devtreez website, plan scope, regulated services and AI features." },
  "/cookies": { title: "Cookie Policy | Devtreez", description: "How the Devtreez website uses cookies and how to change your analytics choice." },
};

for (const s of solutions) {
  pages[`/solutions/${s.slug}`] = {
    title: s.metaTitle,
    description: s.metaDescription,
    crumbs: [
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
        areaServed: [{ "@type": "Country", name: "India" }, "Worldwide"],
      },
      faqPage(s.faqs),
    ],
  };
}

for (const p of projects) {
  pages[`/projects/${p.slug}`] = {
    title: `${p.title}: ${p.label} | Devtreez`,
    description: `${p.description} An interactive concept demo built with simulated data.`,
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
export function getHeadTags(meta) {
  return [
    { tag: "meta", key: "name", attrs: { name: "description", content: meta.description } },
    { tag: "meta", key: "name", attrs: { name: "robots", content: meta.noindex ? "noindex, follow" : "index, follow, max-image-preview:large" } },
    ...(meta.noindex ? [] : [{ tag: "link", key: "rel", attrs: { rel: "canonical", href: meta.url } }]),
    { tag: "meta", key: "property", attrs: { property: "og:type", content: "website" } },
    { tag: "meta", key: "property", attrs: { property: "og:site_name", content: SITE_NAME } },
    { tag: "meta", key: "property", attrs: { property: "og:locale", content: "en_IN" } },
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
