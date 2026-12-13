import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import process from "node:process";
import { buildLlmsTxt, getHeadTags, getPageMeta, privateRoutes, routes, SITE_URL } from "../seo/meta";
import { legacyRedirects } from "../data/redirects";
import { solutions } from "../data/solutions";

const types = (meta) => meta.jsonLd["@graph"].flatMap((n) => [].concat(n["@type"]));

describe("SEO metadata", () => {
  it("home has a global title and description", () => {
    const meta = getPageMeta("/");
    expect(meta.title).toBe("Devtreez | AI Automation & Custom Software Development Company");
    expect(meta.description).toMatch(/^Build smarter, automate faster and scale without limits\./);
    expect(meta.title.length).toBeLessThanOrEqual(70);
    expect(meta.description.length).toBeLessThanOrEqual(175);
  });

  it("has search-focused landing pages for the key services", () => {
    for (const slug of ["ai-automation", "ai-agent-development", "custom-software-development", "saas-development", "crm-development", "website-development", "ecommerce-development", "mobile-app-development"]) {
      const meta = getPageMeta(`/services/${slug}`);
      expect(meta.noindex).toBeFalsy();
      const svc = meta.jsonLd["@graph"].find((n) => n["@type"] === "Service");
      expect(svc.offers.length).toBeGreaterThan(0);
      svc.offers.forEach((o) => expect(o.priceCurrency).toBe("USD"));
    }
  });

  it("keeps the admin page out of search", () => {
    expect(routes).not.toContain("/admin");
    expect(getPageMeta("/admin").noindex).toBe(true);
  });

  it("every indexable page has a unique title, description and self-referencing canonical", () => {
    const titles = new Set();
    const descriptions = new Set();
    for (const route of routes) {
      const meta = getPageMeta(route);
      expect(titles.has(meta.title), `duplicate title on ${route}`).toBe(false);
      expect(descriptions.has(meta.description), `duplicate description on ${route}`).toBe(false);
      titles.add(meta.title);
      descriptions.add(meta.description);
      const canonical = getHeadTags(meta).find((t) => t.attrs.rel === "canonical");
      expect(canonical.attrs.href).toBe(`${SITE_URL}${route === "/" ? "/" : route}`);
      expect(getHeadTags(meta).find((t) => t.attrs.property === "og:title").attrs.content).toBe(meta.title);
      expect(meta.updated).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    }
  });

  it("covers every new route and none of the old ones", () => {
    for (const r of ["/", "/services", "/industries", "/pricing", "/work", "/technology-lab", "/about", "/contact", "/book-consultation", "/india", "/india/plans", "/solutions", "/how-it-works", "/who-we-help", "/book-business-systems-review", "/privacy", "/terms", "/cookies"]) {
      expect(routes).toContain(r);
    }
    solutions.forEach((s) => expect(routes).toContain(`/solutions/${s.slug}`));
    legacyRedirects.forEach(([from]) => expect(routes).not.toContain(from));
    expect(routes.some((r) => /membership|launchpad|order/.test(r))).toBe(false);
  });

  it("careers is noindex and out of the sitemap until genuine roles exist", () => {
    expect(routes).not.toContain("/careers");
    expect(privateRoutes).toContain("/careers");
    const meta = getPageMeta("/careers");
    expect(meta.noindex).toBe(true);
    expect(getHeadTags(meta).find((t) => t.attrs.name === "robots").attrs.content).toMatch(/noindex/);
  });

  it("uses truthful structured data", () => {
    const home = getPageMeta("/");
    expect(types(home)).toEqual(expect.arrayContaining(["Organization", "ProfessionalService", "WebSite", "FAQPage"]));
    const json = JSON.stringify(home.jsonLd);
    expect(json).not.toMatch(/aggregateRating|"Review"|"review"|award/i);

    const india = getPageMeta("/india/plans");
    const service = india.jsonLd["@graph"].find((n) => n["@type"] === "Service");
    expect(service.offers.map((o) => o.price).sort((a, b) => a - b)).toEqual([4999, 9999, 19999, 49990, 99990, 199990]);
    service.offers.forEach((o) => {
      expect(o.priceCurrency).toBe("INR");
      expect(o.priceSpecification.valueAddedTaxIncluded).toBe(false);
    });
    expect(types(india)).toContain("BreadcrumbList");
    expect(JSON.stringify(getPageMeta("/").jsonLd)).not.toMatch(/certified|certification|official partner|partner of|"award/i);

    // FAQPage only where FAQs are visible on the page.
    for (const r of ["/how-it-works", "/who-we-help", "/work", "/about", "/contact", "/book-business-systems-review", "/book-consultation", "/industries"]) {
      expect(types(getPageMeta(r))).not.toContain("FAQPage");
    }
    expect(types(getPageMeta(`/solutions/${solutions[0].slug}`))).toEqual(expect.arrayContaining(["Service", "FAQPage", "BreadcrumbList"]));
  });
});

describe("hosting redirects", () => {
  it("firebase.json returns a 301 for every legacy URL", () => {
    const config = JSON.parse(readFileSync(resolve(process.cwd(), "firebase.json"), "utf8"));
    const redirects = config.hosting.redirects;
    for (const [from, to] of legacyRedirects) {
      expect(redirects).toContainEqual({ source: from, destination: to, type: 301 });
    }
  });

  it("leads with the brand and describes the organisation for brand searches", () => {
    const meta = getPageMeta("/");
    expect(meta.title.startsWith("Devtreez")).toBe(true);
    const org = meta.jsonLd["@graph"].find((n) => n["@id"]?.endsWith("#organization"));
    expect(org.alternateName).toContain("Devtreez Global");
    expect(org.knowsAbout.length).toBeGreaterThan(5);
    const faq = meta.jsonLd["@graph"].find((n) => n["@type"] === "FAQPage");
    expect(faq.mainEntity[0].name).toBe("What is Devtreez?");
  });

  it("builds llms.txt summaries with every service and no unverifiable claims", () => {
    const short = buildLlmsTxt();
    const full = buildLlmsTxt({ full: true });
    expect(short.startsWith("# Devtreez\n")).toBe(true);
    expect(short).toContain("https://www.devtreez.com/services/ai-agent-development");
    expect(full).toContain("### What is Devtreez?");
    expect(full.length).toBeGreaterThan(short.length);
    expect(full).not.toMatch(/award|certified|testimonial|offices in/i);
  });
});

describe("social profiles", () => {
  it("lists only real profile URLs in the organisation's sameAs", async () => {
    const { activeSocialLinks } = await import("../data/social");
    const org = getPageMeta("/").jsonLd["@graph"].find((n) => n["@id"]?.endsWith("#organization"));
    expect(org.sameAs).toEqual(activeSocialLinks.map((s) => s.url));
    expect(org.sameAs).toContain("https://www.linkedin.com/company/devtreez/");
    for (const url of org.sameAs) expect(url).not.toMatch(/[?]/);
  });
});
