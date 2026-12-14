import { describe, expect, it } from "vitest";
import { screen } from "@testing-library/react";
import { renderApp } from "./renderApp";
import { solutions } from "../data/solutions";
import { CONCEPT_LABEL, FEATURED_PROJECT_SLUGS, projects } from "../data/siteContent";
import { legacyRedirects } from "../data/redirects";
import { services } from "../data/globalServices";
import { guides } from "../data/guides";
import { industries } from "../data/industries";

const h1 = async () => await screen.findAllByRole("heading", { level: 1 }, { timeout: 5000 });
const text = (el) => el.textContent.replace(/\s+/g, " ").trim();

const pages = [
  ["/", "Build Smarter. Automate Faster. Scale Without Limits."],
  ["/services", "Build, automate and scale with one technology partner."],
  ["/industries", "Software and automation shaped around how your industry works."],
  ["/pricing", "Transparent starting prices for every kind of project."],
  ["/work", "Engineering you can see and try."],
  ["/technology-lab", "Engineering you can try for yourself."],
  ["/about", "A remote-first technology partner for ambitious businesses."],
  ["/contact", "Tell us about your project."],
  ["/book-consultation", "Book a free consultation."],
  ["/india", "One partner to set up, run and grow your business systems."],
  ["/india/plans", "One monthly plan for the systems your business runs on."],
  ["/solutions", "Six connected areas, one accountable team."],
  ["/how-it-works", "A practical operating rhythm for your business."],
  ["/who-we-help", "Built for founders and growing SMEs, in India and worldwide."],
  ["/book-business-systems-review", "Book a free Business Systems Review."],
  ["/privacy", "Privacy policy"],
  ["/terms", "Terms of service"],
  ["/cookies", "Cookie policy"],
];

describe("routes", () => {
  it.each(pages)("%s renders exactly one H1 with the agreed copy", async (path, expected) => {
    renderApp(path);
    const headings = await h1();
    expect(headings).toHaveLength(1);
    expect(text(headings[0])).toBe(expected);
  });

  it.each(services.map((s) => [s.slug, s.h1]))("/services/%s renders its landing page", async (slug, expected) => {
    renderApp(`/services/${slug}`);
    const [heading] = await h1();
    expect(text(heading)).toBe(expected);
    expect(screen.getAllByTestId(/^tier-/).length).toBeGreaterThan(0);
  });

  it.each(guides.map((g) => [g.slug, g.title]))("/guides/%s renders its guide with live tier prices", async (slug, expected) => {
    renderApp(`/guides/${slug}`);
    const [heading] = await h1();
    expect(text(heading)).toBe(expected);
    expect(screen.getAllByTestId(/^tier-/).length).toBeGreaterThan(0);
  });

  it.each(industries.map((i) => [i.slug, i.name]))("/industries/%s renders its page", async (slug, expected) => {
    renderApp(`/industries/${slug}`);
    const [heading] = await h1();
    expect(text(heading)).toBe(expected);
  });

  it.each(solutions.map((s) => [s.slug, s.h1]))("/solutions/%s (India) renders its H1", async (slug, expected) => {
    renderApp(`/solutions/${slug}`);
    const [heading] = await h1();
    expect(text(heading)).toBe(expected);
  });

  it.each(projects.map((p) => [p.slug, p.title]))("/projects/%s is labelled as a concept demonstration", async (slug, title) => {
    renderApp(`/projects/${slug}`);
    const [heading] = await h1();
    expect(heading.textContent).toBe(title);
    expect(screen.getByTestId("demo-disclaimer").textContent).toMatch(/^Concept Demonstration – Not a Client Project\./);
  });

  it("features the six requested concept demonstrations", () => {
    expect(FEATURED_PROJECT_SLUGS).toHaveLength(6);
    const titles = FEATURED_PROJECT_SLUGS.map((s) => projects.find((p) => p.slug === s).title);
    expect(titles).toEqual([
      "AI Support Copilot",
      "AI Lead Management System",
      "AI Appointment Booking System",
      "Custom CRM Dashboard",
      "AI-Powered Learning Management System",
      "E-commerce Platform",
    ]);
    projects.forEach((p) => expect(p.label).toBe(CONCEPT_LABEL));
  });

  it.each(legacyRedirects)("%s redirects to %s", async (from, to) => {
    renderApp(from);
    const expected = pages.find(([p]) => p === to)[1];
    const [heading] = await h1();
    expect(text(heading)).toBe(expected);
  });

  it("unknown URLs and slugs show the 404 page", async () => {
    for (const path of ["/no-such-page", "/services/not-a-service", "/industries/nope", "/solutions/nope"]) {
      const { unmount } = renderApp(path);
      const [heading] = await h1();
      expect(heading.textContent).toMatch(/doesn.?t exist/i);
      unmount();
    }
  });

  it("the home page has the global hero copy and CTAs", async () => {
    renderApp("/");
    await h1();
    expect(screen.getByText("We help ambitious businesses build digital products, automate operations with AI and scale through intelligent software solutions.")).toBeTruthy();
    expect(screen.getByTestId("hero-trust").textContent).toBe("Remote-first technology partner | Serving businesses worldwide | Based in India.");
    const hero = document.getElementById("home");
    expect(hero.querySelector('a[href="/book-consultation"]').textContent).toMatch(/Book a Free Consultation/);
    expect(hero.querySelector('a[href="/services"]').textContent).toBe("Explore Our Solutions");
  });

  it("keeps India compliance messaging off the global home page", async () => {
    renderApp("/");
    await h1();
    const main = document.querySelector("main").textContent;
    expect(main).not.toMatch(/Udyam|statutory filings?|company-secretarial/i);
  });

  it("no page shows zero-value metrics or placeholder links", async () => {
    for (const [path] of pages) {
      const { unmount } = renderApp(path);
      await h1();
      expect(document.body.textContent).not.toMatch(/\b0\+/);
      expect(document.querySelector('a[href="#"]')).toBeNull();
      unmount();
    }
  });
});
