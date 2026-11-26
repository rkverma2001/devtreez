import { describe, expect, it } from "vitest";
import { screen } from "@testing-library/react";
import { renderApp } from "./renderApp";
import { solutions } from "../data/solutions";
import { projects } from "../data/siteContent";
import { legacyRedirects } from "../data/redirects";

const h1 = async () => (await screen.findAllByRole("heading", { level: 1 }, { timeout: 5000 }));

const pages = [
  ["/", "One partner to set up, run and grow your business systems."],
  ["/solutions", "Six connected areas, one accountable team."],
  ["/pricing", "One monthly plan for the systems your business runs on."],
  ["/how-it-works", "A practical operating rhythm for your business."],
  ["/who-we-help", "Built for founders and growing SMEs, in India and worldwide."],
  ["/work", "Engineering you can see and try."],
  ["/technology-lab", "Engineering you can try for yourself."],
  ["/about", "A technical partner built for the everyday complexity of growing a business."],
  ["/contact", "Tell us what is getting in the way of growth."],
  ["/book-business-systems-review", "Book a free Business Systems Review."],
  ["/privacy", "Privacy policy"],
  ["/terms", "Terms of service"],
  ["/cookies", "Cookie policy"],
];

describe("routes", () => {
  it.each(pages)("%s renders exactly one H1 with the agreed copy", async (path, text) => {
    renderApp(path);
    const headings = await h1();
    expect(headings).toHaveLength(1);
    expect(headings[0].textContent.replace(/\s+/g, " ").trim()).toBe(text);
  });

  it.each(solutions.map((s) => [s.slug, s.h1]))("/solutions/%s renders its H1", async (slug, text) => {
    renderApp(`/solutions/${slug}`);
    const [heading] = await h1();
    expect(heading.textContent.trim()).toBe(text);
  });

  it.each(projects.map((p) => [p.slug, p.title]))("/projects/%s is kept and labelled truthfully", async (slug, title) => {
    renderApp(`/projects/${slug}`);
    const [heading] = await h1();
    expect(heading.textContent).toBe(title);
    expect(screen.getByTestId("demo-disclaimer").textContent).toMatch(/^Interactive concept demo: .*not a client project/);
  });

  it.each(legacyRedirects)("%s redirects to %s", async (from, to) => {
    renderApp(from);
    const expected = pages.find(([p]) => p === to)[1];
    const [heading] = await h1();
    expect(heading.textContent.replace(/\s+/g, " ").trim()).toBe(expected);
  });

  it("unknown URLs show the 404 page", async () => {
    renderApp("/no-such-page");
    const [heading] = await h1();
    expect(heading.textContent).toMatch(/doesn.?t exist/i);
  });

  it("an unknown solution slug shows the 404 page", async () => {
    renderApp("/solutions/not-a-solution");
    const [heading] = await h1();
    expect(heading.textContent).toMatch(/doesn.?t exist/i);
  });

  it("the home page has the brief's hero copy and sections in order", async () => {
    renderApp("/");
    await h1();
    expect(screen.getByText("MANAGED BUSINESS SYSTEMS FOR SMEs IN INDIA AND WORLDWIDE")).toBeTruthy();
    expect(screen.getByText(/keeps the moving parts connected\./)).toBeTruthy();
    expect(screen.getByText("For founders and growing SMEs. Clear scope. One accountable team. Taxes and third-party charges extra where applicable.")).toBeTruthy();
    const ids = [...document.querySelectorAll("main section[id]")].map((s) => s.id);
    expect(ids).toEqual(["home", "problem", "solutions", "how-it-works", "pricing", "ai", "separately", "work", "who-we-help", "faq", "get-started"]);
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
