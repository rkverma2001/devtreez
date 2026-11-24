import { describe, expect, it, vi } from "vitest";
import { sanitizeParams, track } from "../lib/analytics";
import { captureAttribution, getAttribution } from "../lib/attribution";

describe("analytics privacy", () => {
  it("keeps only whitelisted, non-identifying parameters", () => {
    expect(
      sanitizeParams({
        plan: "growth",
        billing: "annual",
        email: "asha@example.com",
        phone: "+91 98765 43210",
        message: "hello",
        location: "asha@example.com",
        form_id: "+91 98765 43210",
        field_count: 3,
      })
    ).toEqual({ plan: "growth", billing: "annual", field_count: 3 });
  });

  it("sends nothing without consent", () => {
    const gtag = vi.fn();
    window.gtag = gtag;
    track("select_plan", { plan: "growth" });
    expect(gtag).not.toHaveBeenCalled();

    localStorage.setItem("dtz-analytics-consent", "granted");
    track("select_plan", { plan: "growth", email: "a@b.co" });
    expect(gtag).toHaveBeenCalledWith("event", "select_plan", { plan: "growth" });
    delete window.gtag;
  });
});

describe("lead attribution", () => {
  it("captures UTM/landing/referrer once per session for the lead body", () => {
    window.history.replaceState(null, "", "/pricing?utm_source=google&utm_medium=cpc&utm_campaign=sme&email=leak@example.com");
    captureAttribution();
    window.history.replaceState(null, "", "/contact?utm_source=other");
    captureAttribution();
    const a = getAttribution();
    expect(a).toMatchObject({ utm_source: "google", utm_medium: "cpc", utm_campaign: "sme", landingPage: "/pricing" });
    expect(JSON.stringify(a)).not.toContain("leak@example.com");
    window.history.replaceState(null, "", "/");
  });
});
