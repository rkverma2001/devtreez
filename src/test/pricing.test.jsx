import { describe, expect, it } from "vitest";
import { screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { renderApp } from "./renderApp";
import { REGULATED_SERVICES_NOTICE, SHARED_SCOPE_STATEMENT, aiDefinitions } from "../data/plans";

const EXACT_SCOPE =
  "All plans can request support across business setup coordination, IT, CRM/operations, marketing, software and AI. Your plan’s shared allowance is used across the work you choose each month. New builds, statutory filings, licences and specialist professional services are quoted separately.";
const EXACT_REGULATED =
  "Devtreez coordinates operational requirements and connects you with appropriate independent professionals where required. Regulated legal, tax, accounting, audit, company-secretarial, and financial services are not provided as part of the Devtreez subscription unless separately contracted with an eligible professional/partner. Devtreez does not provide legal, tax, accounting, investment, or financial advice.";

async function openPricing() {
  renderApp("/pricing");
  await screen.findByRole("heading", { level: 1 });
}

const price = (id) => screen.getAllByTestId(`price-${id}`)[0].textContent;

describe("pricing", () => {
  it("keeps the exact commercial statements", () => {
    expect(SHARED_SCOPE_STATEMENT).toBe(EXACT_SCOPE);
    expect(REGULATED_SERVICES_NOTICE).toBe(EXACT_REGULATED);
  });

  it("shows exact monthly prices by default", async () => {
    await openPricing();
    expect(price("essential")).toBe("₹4,999");
    expect(price("growth")).toBe("₹9,999");
    expect(price("business-pro")).toBe("₹19,999");
    expect(price("custom")).toBe("From ₹30,000");
  });

  it("switches to exact annual prices with the toggle, by click and by arrow key", async () => {
    const user = userEvent.setup();
    await openPricing();
    const group = screen.getAllByRole("radiogroup", { name: "Billing period" })[0];
    await user.click(within(group).getByRole("radio", { name: "Annual" }));
    expect(within(group).getByRole("radio", { name: "Annual" }).getAttribute("aria-checked")).toBe("true");
    expect(price("essential")).toBe("₹49,990");
    expect(price("growth")).toBe("₹99,990");
    expect(price("business-pro")).toBe("₹1,99,990");
    expect(price("custom")).toBe("Annual scope and price quoted after discovery");

    await user.keyboard("{ArrowLeft}");
    expect(price("essential")).toBe("₹4,999");
    expect(document.activeElement.textContent).toBe("Monthly");
  });

  it("switches to exact US-dollar prices for international clients", async () => {
    const user = userEvent.setup();
    await openPricing();
    const currency = screen.getAllByRole("radiogroup", { name: "Currency" })[0];
    await user.click(within(currency).getByRole("radio", { name: /USD/ }));
    expect(price("essential")).toBe("$99");
    expect(price("growth")).toBe("$199");
    expect(price("business-pro")).toBe("$399");
    expect(price("custom")).toBe("From $599");
    expect(screen.getAllByText(/excl\. taxes/).length).toBeGreaterThan(0);
    expect(localStorage.getItem("dtz-currency")).toBe("USD");

    const billing = screen.getAllByRole("radiogroup", { name: "Billing period" })[0];
    await user.click(within(billing).getByRole("radio", { name: "Annual" }));
    expect(price("essential")).toBe("$990");
    expect(price("growth")).toBe("$1,990");
    expect(price("business-pro")).toBe("$3,990");

    await user.click(within(currency).getByRole("radio", { name: /INR/ }));
    expect(price("growth")).toBe("₹99,990");
  });

  it("puts the shared-scope statement beside every plan comparison", async () => {
    await openPricing();
    const statements = screen.getAllByTestId("shared-scope-statement");
    expect(statements.length).toBeGreaterThanOrEqual(2); // plan cards + comparison
    statements.forEach((s) => expect(s.textContent).toBe(EXACT_SCOPE));
    const comparison = screen.getByTestId("comparison-table").closest("div").parentElement;
    expect(within(comparison).getByTestId("shared-scope-statement")).toBeTruthy();
  });

  it("shows the regulated notice, AI definitions and what starts separately", async () => {
    await openPricing();
    expect(screen.getAllByTestId("regulated-notice")[0].textContent).toBe(EXACT_REGULATED);
    const defs = screen.getByTestId("ai-definitions").textContent;
    expect(defs).toContain("An AI action is one text-model request or workflow decision.");
    expect(defs).toContain("An active workflow is one configured, approved automation with a defined trigger, action, owner and monitoring.");
    expect(defs).toContain(aiDefinitions.exclusions);
    for (const item of ["Government fees", "CA/CS/lawyer/professional fees", "Paid-media (advertising) spend", "New websites, apps or custom software", "Premium integrations"]) {
      expect(screen.getAllByText(item).length).toBeGreaterThan(0);
    }
  });

  it("has no payment CTA: every plan leads to a free review", async () => {
    await openPricing();
    expect(document.body.textContent).not.toMatch(/buy now|pay now|checkout|subscribe now/i);
    const ctas = screen.getAllByRole("link", { name: /Choose after a free review/ });
    expect(ctas.length).toBe(4);
    ctas.forEach((a) => expect(a.getAttribute("href")).toBe("/book-business-systems-review"));
    expect(screen.getByRole("heading", { name: "Choose a plan after a free review." })).toBeTruthy();
  });

  it("is responsive: a table on large screens and an accordion on small screens", async () => {
    await openPricing();
    const table = screen.getByTestId("comparison-table");
    const accordion = screen.getByTestId("comparison-accordion");
    expect(table.className).toMatch(/\bhidden\b/);
    expect(table.className).toMatch(/\blg:block\b/);
    expect(accordion.className).toMatch(/\blg:hidden\b/);
    // Plan cards stack on phones (single column until sm).
    const list = screen.getAllByRole("list", { name: "Plans" })[0];
    expect(list.className).toMatch(/^grid sm:grid-cols-2 xl:grid-cols-4/);
  });

  it("the home page previews prices with its own toggle", async () => {
    const user = userEvent.setup();
    renderApp("/");
    await screen.findAllByRole("heading", { level: 1 });
    expect(price("growth")).toBe("₹9,999");
    await user.click(screen.getByRole("radio", { name: "Annual" }));
    expect(price("growth")).toBe("₹99,990");
  });
});
