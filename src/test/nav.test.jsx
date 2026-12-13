import { describe, expect, it } from "vitest";
import { screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { renderApp } from "./renderApp";
import { services } from "../data/globalServices";
import { solutions } from "../data/solutions";

const mainNav = () => screen.getByRole("navigation", { name: "Main" });
const labels = () => [...mainNav().querySelector("ul").children].map((li) => li.querySelector("button, a").textContent.trim());

describe("navigation", () => {
  it("global pages show the global menu, currency selector and consultation CTA", async () => {
    renderApp("/about");
    await screen.findAllByRole("heading", { level: 1 });
    expect(labels()).toEqual(["Services", "Industries", "Pricing", "Work", "About"]);
    expect(within(mainNav()).queryByText(/careers/i)).toBeNull();
    expect(within(mainNav()).getByRole("link", { name: "Book a Free Consultation" }).getAttribute("href")).toBe("/book-consultation");
    expect(within(mainNav()).getByLabelText("Display currency")).toBeTruthy();
  });

  it("India pages show the India menu and review CTA", async () => {
    renderApp("/india");
    await screen.findAllByRole("heading", { level: 1 });
    expect(labels()).toEqual(["India home", "Solutions", "Plans", "How it works", "Who we help"]);
    expect(within(mainNav()).getByRole("link", { name: "Free review" }).getAttribute("href")).toBe("/book-business-systems-review");
  });

  it("has no Global / India switch, only a currency selector showing the symbol", async () => {
    renderApp("/");
    await screen.findAllByRole("heading", { level: 1 });
    expect(screen.queryByRole("navigation", { name: "Market" })).toBeNull();
    expect(within(mainNav()).queryByRole("link", { name: "Global" })).toBeNull();
    const select = within(mainNav()).getByLabelText("Display currency");
    expect(select.parentElement.textContent).toContain("$ USD");
    expect([...select.options].map((o) => o.textContent)).toContain("₹ INR – Indian Rupee");
  });

  it("Services opens a keyboard-accessible menu of every service and closes on Escape", async () => {
    const user = userEvent.setup();
    renderApp("/about");
    await screen.findAllByRole("heading", { level: 1 });
    const button = within(mainNav()).getByRole("button", { name: "Services" });
    button.focus();
    await user.keyboard("{Enter}");
    expect(button.getAttribute("aria-expanded")).toBe("true");
    const menu = document.getElementById(button.getAttribute("aria-controls"));
    for (const s of services) expect(within(menu).getByRole("link", { name: s.name }).getAttribute("href")).toBe(`/services/${s.slug}`);
    await user.keyboard("{Escape}");
    expect(button.getAttribute("aria-expanded")).toBe("false");
    expect(document.activeElement).toBe(button);
  });

  it("India Solutions menu lists the six India pillars", async () => {
    const user = userEvent.setup();
    renderApp("/india");
    await screen.findAllByRole("heading", { level: 1 });
    await user.click(within(mainNav()).getByRole("button", { name: "Solutions" }));
    const menu = document.getElementById(within(mainNav()).getByRole("button", { name: "Solutions" }).getAttribute("aria-controls"));
    for (const s of solutions) expect(within(menu).getByRole("link", { name: s.name }).getAttribute("href")).toBe(`/solutions/${s.slug}`);
  });

  it("mobile menu opens, expands Services and closes after navigating", async () => {
    const user = userEvent.setup();
    renderApp("/about");
    await screen.findAllByRole("heading", { level: 1 });
    await user.click(screen.getByRole("button", { name: "Open menu" }));
    const mobile = document.getElementById("mobile-menu");
    await user.click(within(mobile).getByRole("button", { name: "Services" }));
    expect(within(mobile).getByRole("link", { name: "AI Automation Services" })).toBeTruthy();
    await user.click(within(mobile).getByRole("link", { name: "Pricing" }));
    expect(await screen.findByRole("heading", { level: 1, name: /Transparent starting prices/ }, { timeout: 5000 })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Open menu" }).getAttribute("aria-expanded")).toBe("false");
  });

  it("has a skip link to the main landmark", async () => {
    renderApp("/");
    await screen.findAllByRole("heading", { level: 1 });
    expect(screen.getByRole("link", { name: "Skip to main content" }).getAttribute("href")).toBe("#main");
    expect(document.getElementById("main").tagName).toBe("MAIN");
  });

  it("footer has a contact CTA, verified contact details, grouped links and no placeholder links", async () => {
    renderApp("/");
    await screen.findAllByRole("heading", { level: 1 });
    const footer = document.querySelector("footer");
    for (const name of ["Services", "Company", "Devtreez India", "Legal"]) expect(within(footer).getByRole("navigation", { name })).toBeTruthy();
    expect(within(footer).getByRole("link", { name: /Book a Free Consultation/ })).toBeTruthy();
    expect(footer.querySelector('a[href="tel:+918707878731"]')).toBeTruthy();
    expect(footer.querySelector('a[href="mailto:hello@devtreez.com"]')).toBeTruthy();
    expect(footer.querySelector('a[href="#"]')).toBeNull();
  });
});
