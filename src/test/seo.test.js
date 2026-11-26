import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import process from "node:process";
import { getHeadTags, getPageMeta, privateRoutes, routes, SITE_URL } from "../seo/meta";
import { legacyRedirects } from "../data/redirects";
import { solutions } from "../data/solutions";

const types = (meta) => meta.jsonLd["@graph"].flatMap((n) => [].concat(n["@type"]));

describe("SEO metadata", () => {
  it("home has the exact title and description", () => {
    const meta = getPageMeta("/");
    expect(meta.title).toBe("Managed Business Services, IT & AI Automation for SMEs | Devtreez");
    expect(meta.description).toBe(
      "One partner for business setup coordination, managed IT, CRM, digital growth, software and practical AI automation for growing SMEs in India and worldwide."
    );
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
    for (const r of ["/", "/solutions", "/pricing", "/how-it-works", "/who-we-help", "/work", "/technology-lab", "/about", "/contact", "/book-business-systems-review", "/privacy", "/terms", "/cookies"]) {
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

    const pricing = getPageMeta("/pricing");
    const service = pricing.jsonLd["@graph"].find((n) => n["@type"] === "Service");
    const byCurrency = (c) => service.offers.filter((o) => o.priceCurrency === c).map((o) => o.price).sort((a, b) => a - b);
    expect(byCurrency("INR")).toEqual([4999, 9999, 19999, 49990, 99990, 199990]);
    expect(byCurrency("USD")).toEqual([99, 199, 399, 990, 1990, 3990]);
    service.offers.forEach((o) => expect(o.priceSpecification.valueAddedTaxIncluded).toBe(false));
    expect(types(pricing)).toContain("BreadcrumbList");

    // FAQPage only where FAQs are visible on the page.
    for (const r of ["/how-it-works", "/who-we-help", "/work", "/about", "/contact", "/book-business-systems-review"]) {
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
});
