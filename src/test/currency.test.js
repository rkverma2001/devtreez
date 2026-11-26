import { describe, expect, it, vi } from "vitest";
import { detectCurrency, getCurrency } from "../lib/currency";

const withTimeZone = (timeZone, fn) => {
  const spy = vi.spyOn(Intl, "DateTimeFormat").mockImplementation(() => ({ resolvedOptions: () => ({ timeZone }) }));
  try {
    return fn();
  } finally {
    spy.mockRestore();
  }
};

describe("currency detection", () => {
  it("uses INR for India and USD elsewhere", () => {
    expect(withTimeZone("Asia/Kolkata", detectCurrency)).toBe("INR");
    expect(withTimeZone("Asia/Calcutta", detectCurrency)).toBe("INR");
    expect(withTimeZone("America/New_York", detectCurrency)).toBe("USD");
    expect(withTimeZone("Europe/London", detectCurrency)).toBe("USD");
  });

  it("a visitor's saved choice wins over the time zone", () => {
    localStorage.setItem("dtz-currency", "USD");
    expect(withTimeZone("Asia/Kolkata", getCurrency)).toBe("USD");
    localStorage.removeItem("dtz-currency");
    expect(withTimeZone("Asia/Dubai", getCurrency)).toBe("USD");
  });
});
