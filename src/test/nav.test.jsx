import { describe, expect, it } from "vitest";
import { screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { renderApp } from "./renderApp";
import { solutions } from "../data/solutions";

const mainNav = () => screen.getByRole("navigation", { name: "Main" });

describe("primary navigation", () => {
  it("has the agreed items, in order, with no Careers", async () => {
    renderApp("/about");
    await screen.findAllByRole("heading", { level: 1 });
    const nav = mainNav();
    const desktopList = nav.querySelector("ul");
    const labels = [...desktopList.children].map((li) => li.querySelector("button, a").textContent.trim());
    expect(labels).toEqual(["Solutions", "Pricing", "How it works", "Who we help", "Work & demos", "About"]);
    expect(within(nav).queryByText(/careers/i)).toBeNull();
    expect(within(nav).getByRole("link", { name: "Get a free Business Systems Review" }).getAttribute("href")).toBe("/book-business-systems-review");
  });

  it("Solutions opens a keyboard-accessible menu of the six pillars and closes on Escape", async () => {
    const user = userEvent.setup();
    renderApp("/about");
    await screen.findAllByRole("heading", { level: 1 });
    const button = within(mainNav()).getByRole("button", { name: "Solutions" });
    expect(button.getAttribute("aria-expanded")).toBe("false");

    button.focus();
    await user.keyboard("{Enter}");
    expect(button.getAttribute("aria-expanded")).toBe("true");
    const menu = document.getElementById(button.getAttribute("aria-controls"));
    expect(menu.hidden).toBe(false);
    for (const s of solutions) {
      expect(within(menu).getByRole("link", { name: new RegExp(s.name) }).getAttribute("href")).toBe(`/solutions/${s.slug}`);
    }

    await user.keyboard("{Escape}");
    expect(button.getAttribute("aria-expanded")).toBe("false");
    expect(document.activeElement).toBe(button);
  });

  it("mobile menu opens, expands Solutions and closes after navigating", async () => {
    const user = userEvent.setup();
    renderApp("/about");
    await screen.findAllByRole("heading", { level: 1 });
    const toggle = screen.getByRole("button", { name: "Open menu" });
    await user.click(toggle);
    expect(toggle.getAttribute("aria-expanded")).toBe("true");

    const mobile = document.getElementById("mobile-menu");
    const solutionsBtn = within(mobile).getByRole("button", { name: "Solutions" });
    await user.click(solutionsBtn);
    expect(solutionsBtn.getAttribute("aria-expanded")).toBe("true");
    expect(within(mobile).getAllByRole("link").length).toBeGreaterThanOrEqual(6 + 1 + 5 + 1);

    await user.click(within(mobile).getByRole("link", { name: "Pricing" }));
    expect(await screen.findByRole("heading", { level: 1, name: /One monthly plan/ }, { timeout: 5000 })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Open menu" }).getAttribute("aria-expanded")).toBe("false");
  });

  it("has a skip link to the main landmark", async () => {
    renderApp("/");
    await screen.findAllByRole("heading", { level: 1 });
    const skip = screen.getByRole("link", { name: "Skip to main content" });
    expect(skip.getAttribute("href")).toBe("#main");
    expect(document.getElementById("main").tagName).toBe("MAIN");
  });

  it("footer has verified contact details, grouped links and no placeholder social links", async () => {
    renderApp("/");
    await screen.findAllByRole("heading", { level: 1 });
    const footer = document.querySelector("footer");
    for (const name of ["Solutions", "Company", "Resources", "Legal"]) {
      expect(within(footer).getByRole("navigation", { name })).toBeTruthy();
    }
    expect(footer.querySelector('a[href="tel:+918707878731"]')).toBeTruthy();
    expect(footer.querySelector('a[href="mailto:hello@devtreez.com"]')).toBeTruthy();
    expect(footer.querySelector('a[href="#"]')).toBeNull();
    expect(footer.querySelector('a[href*="facebook"], a[href*="twitter"], a[href*="instagram"], a[href*="linkedin"]')).toBeNull();
  });
});
