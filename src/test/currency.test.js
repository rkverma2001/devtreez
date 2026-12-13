import { describe, expect, it, vi } from "vitest";
import { convertFromUsd, displayPrice, formatMoney } from "../lib/currency/format";
import { CACHE_KEY, CACHE_TTL_MS, loadRates, readCache, RATE_PROVIDERS, sanitiseRates, STALE_LIMIT_MS } from "../lib/currency/rates";
import { CURRENCY_CODES, USD_PEGS } from "../lib/currency/currencies";
import { sanitiseSiteConfig } from "../lib/siteConfig";

const RATES = { USD: 1, INR: 92.5, GBP: 0.774, EUR: 0.926, CAD: 1.437, AUD: 1.534, AED: 3.6725, SGD: 1.296, NZD: 1.857, CHF: 0.862, JPY: 161.32, SAR: 3.75 };
const norm = (s) => s.replace(/[\u00a0\u202f]/g, " ");

describe("supported currencies", () => {
  it("covers the 12 required currencies with USD first", () => {
    expect(CURRENCY_CODES).toEqual(["USD", "INR", "GBP", "EUR", "CAD", "AUD", "AED", "SGD", "NZD", "CHF", "JPY", "SAR"]);
  });
});

describe("formatting and conversion", () => {
  it.each([
    ["USD", 999, "$999"],
    ["INR", 92408, "₹92,408"],
    ["INR", 184908, "₹1,84,908"], // Indian digit grouping
    ["GBP", 773, "£773"],
    ["EUR", 925, "€925"],
    ["CAD", 1436, "CA$1,436"],
    ["AUD", 1532, "A$1,532"],
    ["AED", 3669, "AED 3,669"],
    ["NZD", 1855, "NZ$1,855"],
    ["SGD", 1295, "SGD 1,295"],
    ["JPY", 161159, "¥161,159"],
  ])("formats %s %d as %s", (currency, amount, expected) => {
    expect(norm(formatMoney(amount, currency))).toMatch(new RegExp(`^${expected.replace(/[$.]/g, "\\$&")}$`));
  });

  it("converts from USD and rounds to whole units", () => {
    expect(convertFromUsd(999, "INR", RATES)).toBe(92408);
    expect(convertFromUsd(999, "GBP", RATES)).toBe(773);
    expect(convertFromUsd(999, "EUR", RATES)).toBe(925);
    expect(convertFromUsd(999, "CAD", RATES)).toBe(1436);
    expect(convertFromUsd(999, "AUD", RATES)).toBe(1532);
    expect(convertFromUsd(999, "AED", RATES)).toBe(3669);
    expect(convertFromUsd(999, "USD", null)).toBe(999);
  });

  it("falls back to the canonical USD amount when a rate is missing or invalid", () => {
    expect(displayPrice(999, "GBP", null)).toEqual({ text: "$999", approximate: false, currency: "USD" });
    expect(displayPrice(999, "SAR", { USD: 1 })).toMatchObject({ text: "$999", currency: "USD" });
    expect(displayPrice(999, "EUR", { EUR: -1 })).toMatchObject({ currency: "USD" });
    expect(displayPrice(999, "EUR", { EUR: NaN })).toMatchObject({ currency: "USD" });
  });

  it("marks converted prices as approximate", () => {
    const p = displayPrice(999, "GBP", RATES);
    expect(p.approximate).toBe(true);
    expect(p.currency).toBe("GBP");
  });
});

describe("exchange-rate providers", () => {
  const er = { result: "success", base_code: "USD", time_last_update_unix: 1765584000, rates: RATES };
  const frankfurter = { base: "USD", date: "2026-12-11", rates: { INR: 92.42, GBP: 0.772, EUR: 0.924 } };
  const response = (body, ok = true) => new Response(JSON.stringify(body), { status: ok ? 200 : 500 });

  it("uses the primary provider and caches the result", async () => {
    const fetchImpl = vi.fn(async () => response(er));
    const r = await loadRates({ fetchImpl, now: 1_000 });
    expect(r.provider).toBe("exchangerate-api");
    expect(r.rates.GBP).toBe(0.774);
    expect(r.updatedAt).toBe(new Date(1765584000 * 1000).toISOString());
    expect(JSON.parse(localStorage.getItem(CACHE_KEY)).provider).toBe("exchangerate-api");
    // a second call within the TTL uses the cache
    await loadRates({ fetchImpl, now: 1_000 + CACHE_TTL_MS - 1 });
    expect(fetchImpl).toHaveBeenCalledTimes(1);
  });

  it("falls back to the second provider and fills AED/SAR from the official pegs", async () => {
    const fetchImpl = vi.fn(async (url) => (url.includes("open.er-api") ? response({}, false) : response(frankfurter)));
    const r = await loadRates({ fetchImpl, now: 5_000 });
    expect(r.provider).toBe("frankfurter");
    expect(r.rates.AED).toBe(USD_PEGS.AED);
    expect(r.rates.SAR).toBe(USD_PEGS.SAR);
    expect(r.rates.INR).toBe(92.42);
  });

  it("returns null (USD fallback) when every provider fails and nothing is cached", async () => {
    const r = await loadRates({ fetchImpl: vi.fn(async () => { throw new TypeError("offline"); }), now: 9_000 });
    expect(r).toBeNull();
  });

  it("uses a stale cache when providers fail, but never one older than a week", async () => {
    localStorage.setItem(CACHE_KEY, JSON.stringify({ rates: RATES, updatedAt: "2026-12-01T00:00:00Z", provider: "exchangerate-api", fetchedAt: 0 }));
    const failing = vi.fn(async () => response({}, false));
    const stale = await loadRates({ fetchImpl: failing, now: CACHE_TTL_MS + 1 });
    expect(stale.rates.GBP).toBe(0.774);
    expect(stale.fresh).toBe(false);
    expect(readCache(STALE_LIMIT_MS + 1)).toBeNull();
    expect(await loadRates({ fetchImpl: failing, now: STALE_LIMIT_MS + 1 })).toBeNull();
  });

  it("rejects malformed provider data", () => {
    expect(sanitiseRates(null)).toBeNull();
    expect(sanitiseRates({ GBP: "0.77", EUR: -2, XYZ: 5 })).toBeNull();
    expect(sanitiseRates({ GBP: 0.77, XYZ: 5 })).toEqual({ USD: 1, GBP: 0.77 });
    expect(RATE_PROVIDERS[0].parse({ result: "error" })).toBeNull();
  });
});

describe("admin configuration is validated before use", () => {
  it("keeps only well-formed prices and currencies", () => {
    const c = sanitiseSiteConfig({
      global: { tiers: { "starter-website": { basePrice: 549 }, bad: { basePrice: -1 }, worse: { basePrice: "abc" } }, featuredServices: ["website-development"] },
      india: { plans: { essential: { monthlyPrice: "₹5,499", annualPrice: "<script>" } } },
      currency: { default: "GBP", supported: ["GBP", "XYZ"] },
    });
    expect(c.tiers).toEqual({ "starter-website": { basePrice: 549 } });
    expect(c.plans).toEqual({ essential: { monthlyPrice: "₹5,499" } });
    expect(c.currency).toEqual({ default: "GBP", supported: ["USD", "GBP"] });
    expect(sanitiseSiteConfig(null).tiers).toEqual({});
  });
});
