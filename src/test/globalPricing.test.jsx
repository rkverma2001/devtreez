import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { renderApp } from "./renderApp";
import { tiers } from "../data/globalServices";
import { __resetCurrencyStore } from "../lib/currency/store";
import { __setRemoteConfig } from "../lib/siteConfig";

const RATES = { result: "success", base_code: "USD", time_last_update_unix: 1765584000, rates: { USD: 1, INR: 92.5, GBP: 0.774, EUR: 0.926, CAD: 1.437, AUD: 1.534, AED: 3.6725, SGD: 1.296, NZD: 1.857, CHF: 0.862, JPY: 161.32, SAR: 3.75 } };
const okFetch = () => vi.fn(async () => new Response(JSON.stringify(RATES), { status: 200 }));
const tierPrice = (id) => screen.getAllByTestId(`tier-price-${id}`)[0].textContent;

beforeEach(() => {
  __resetCurrencyStore();
  localStorage.setItem("dtz-currency", "USD");
});
afterEach(() => __setRemoteConfig(null));

describe("global pricing", () => {
  it("shows the specified USD starting prices by default", async () => {
    renderApp("/pricing");
    await screen.findByRole("heading", { level: 1 }, { timeout: 5000 });
    const expected = {
      "starter-website": "$499", "business-website": "$999", "professional-website": "$1,999", "ecommerce-development": "$2,499+",
      "basic-automation": "$499", "business-automation": "$999", "ai-agent-development": "$1,999", "enterprise-ai": "$5,000+",
      "basic-crm": "$999", "advanced-crm": "$2,499", "custom-business-software": "$5,000+", "mobile-app": "$2,000+",
      "digital-marketing": "$300+ /month", "managed-it": "$199+ /month",
    };
    for (const [id, text] of Object.entries(expected)) expect(tierPrice(id).replace(/\s+/g, " ").trim()).toBe(text);
  });

  it("keeps India plans in INR on the global pricing page", async () => {
    renderApp("/pricing");
    await screen.findByRole("heading", { level: 1 }, { timeout: 5000 });
    expect(screen.getByTestId("india-monthly-essential").textContent).toBe("₹4,999");
    expect(screen.getByTestId("india-monthly-growth").textContent).toBe("₹9,999");
    expect(screen.getByTestId("india-monthly-business-pro").textContent).toBe("₹19,999");
  });

  it("converts prices when the visitor changes currency, without a reload, and labels them approximate", async () => {
    vi.stubGlobal("fetch", okFetch());
    const user = userEvent.setup();
    renderApp("/pricing");
    await screen.findByRole("heading", { level: 1 }, { timeout: 5000 });
    const selector = within(screen.getByRole("navigation", { name: "Main" })).getByLabelText("Display currency");
    await user.selectOptions(selector, "GBP");
    await vi.waitFor(() => expect(tierPrice("business-website")).toMatch(/£773/));
    expect(tierPrice("business-website")).toMatch(/^≈/);
    expect(screen.getAllByTestId("price-disclosure")[0].textContent).toMatch(/approximate conversions/);
    expect(screen.getAllByTestId("price-disclosure")[0].textContent).toMatch(/doesn’t change the billing currency/);
    expect(localStorage.getItem("dtz-currency")).toBe("GBP");
    // India plans are never converted
    expect(screen.getByTestId("india-monthly-essential").textContent).toBe("₹4,999");
  });

  it("falls back to USD when the exchange-rate providers fail", async () => {
    vi.stubGlobal("fetch", vi.fn(async () => { throw new TypeError("network"); }));
    const user = userEvent.setup();
    renderApp("/pricing");
    await screen.findByRole("heading", { level: 1 }, { timeout: 5000 });
    const selector = within(screen.getByRole("navigation", { name: "Main" })).getByLabelText("Display currency");
    await user.selectOptions(selector, "EUR");
    await vi.waitFor(() => expect(screen.getAllByTestId("price-disclosure")[0].textContent).toMatch(/conversion is unavailable/));
    expect(tierPrice("business-website")).toBe("$999");
  });

  it("restores the saved currency on a later visit", async () => {
    localStorage.setItem("dtz-currency", "AED");
    vi.stubGlobal("fetch", okFetch());
    renderApp("/services/website-development");
    await screen.findByRole("heading", { level: 1 }, { timeout: 5000 });
    await vi.waitFor(() => expect(tierPrice("business-website")).toMatch(/AED\s?3,669/));
  });

  it("applies admin price overrides from the controlled configuration", async () => {
    renderApp("/pricing");
    await screen.findByRole("heading", { level: 1 }, { timeout: 5000 });
    act(() => __setRemoteConfig({ tiers: { "business-website": { basePrice: 1099 } }, plans: { essential: { monthlyPrice: "₹5,499" } } }));
    expect(tierPrice("business-website")).toBe("$1,099");
    expect(screen.getByTestId("india-monthly-essential").textContent).toBe("₹5,499");
    // the defaults remain the source of truth when no override exists
    expect(tierPrice("starter-website")).toBe(`$${tiers["starter-website"].basePrice}`);
  });

  it("states that prices are indicative and that third-party costs are separate", async () => {
    renderApp("/services/ai-automation");
    await screen.findByRole("heading", { level: 1 }, { timeout: 5000 });
    expect(screen.getAllByTestId("price-disclosure")[0].textContent).toMatch(/Final pricing depends on scope and requirements/);
    expect(document.body.textContent).toMatch(/AI model\/API usage fees/);
  });
});
