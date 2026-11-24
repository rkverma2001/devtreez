import { describe, expect, it, vi } from "vitest";
import { ApiError } from "../lib/api";
import { firestoreChannel, formsubmitChannel, httpChannel, submitLead, web3formsChannel } from "../lib/leads";

const lead = {
  name: " Asha Rao ",
  email: "asha@example.com",
  phone: "+91 98765 43210",
  company: "Rao Traders",
  city: "",
  needs: ["crm-operations"],
  message: "Dealer enquiries get lost.",
  consent: true,
  preferredReply: "whatsapp",
  source: "contact",
  formId: "contact",
  website: "",
};

const ok = (body = { success: true }) => vi.fn(async () => new Response(JSON.stringify(body), { status: 200 }));

describe("web3forms email channel", () => {
  it("posts a readable email with the visitor as reply-to and no PII in the URL", async () => {
    const fetchImpl = ok();
    await submitLead(lead, { channels: [web3formsChannel("public-key")], fetchImpl });
    const [url, init] = fetchImpl.mock.calls[0];
    expect(url).toBe("https://api.web3forms.com/submit");
    expect(init.method).toBe("POST");
    const body = JSON.parse(init.body);
    expect(body).toMatchObject({
      access_key: "public-key",
      subject: "New enquiry: Asha Rao, Rao Traders",
      replyto: "asha@example.com",
      botcheck: false,
      "Phone / WhatsApp": "+91 98765 43210",
      Needs: "CRM, sales & operations",
      "Reply by": "WhatsApp",
      Form: "Contact page on /",
    });
    expect(body).not.toHaveProperty("City"); // empty fields are left out
    expect(body).not.toHaveProperty("website");
  });

  it("reports Web3Forms errors", async () => {
    const fetchImpl = vi.fn(async () => new Response(JSON.stringify({ success: false, body: { message: "Invalid access key" } }), { status: 400 }));
    await expect(submitLead(lead, { channels: [web3formsChannel("bad")], fetchImpl })).rejects.toThrow(/couldn’t send your message/);
  });
});

describe("formsubmit email channel", () => {
  it("posts to the inbox's AJAX endpoint with a table email, reply-to and one fixed form identity", async () => {
    const fetchImpl = ok({ success: "true", message: "The form was submitted successfully." });
    await submitLead(lead, { channels: [formsubmitChannel("hello@devtreez.com")], fetchImpl });
    const [url, init] = fetchImpl.mock.calls[0];
    expect(url).toBe("https://formsubmit.co/ajax/hello%40devtreez.com");
    expect(init.headers.Accept).toBe("application/json");
    const body = JSON.parse(init.body);
    expect(body).toMatchObject({
      _subject: "New enquiry: Asha Rao, Rao Traders",
      _replyto: "asha@example.com",
      _template: "table",
      _url: "https://www.devtreez.com/",
      Email: "asha@example.com",
      "Reply by": "WhatsApp",
    });
  });

  it("treats FormSubmit's string 'false' as a failure", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    const fetchImpl = ok({ success: "false", message: "This form needs Activation." });
    await expect(submitLead(lead, { channels: [formsubmitChannel("hello@devtreez.com")], fetchImpl })).rejects.toThrow(/couldn’t send your message/);
  });
});

describe("firestore channel", () => {
  it("saves only the allowed fields, trimmed, with status and a server timestamp", async () => {
    const addDoc = vi.fn(async () => ({ id: "x" }));
    const fns = { addDoc, collection: (db, name) => ({ db, name }), serverTimestamp: () => "SERVER_TS" };
    const channel = firestoreChannel({ loadDb: async () => "DB", loadFns: async () => fns });
    sessionStorage.setItem("dtz-attribution", JSON.stringify({ utm_source: "google", landingPage: "/pricing", referrer: "" }));
    await submitLead({ ...lead, unexpected: "x" }, { channels: [channel] });
    const [ref, doc] = addDoc.mock.calls[0];
    expect(ref).toEqual({ db: "DB", name: "leads" });
    expect(doc).toEqual({
      name: "Asha Rao",
      email: "asha@example.com",
      phone: "+91 98765 43210",
      company: "Rao Traders",
      needs: ["crm-operations"],
      message: "Dealer enquiries get lost.",
      consent: true,
      preferredReply: "whatsapp",
      source: "contact",
      formId: "contact",
      page: "/",
      attribution: { utm_source: "google", landingPage: "/pricing" },
      status: "new",
      createdAt: "SERVER_TS",
    });
  });
});

describe("multi-channel delivery", () => {
  const good = (name) => ({ name, send: vi.fn(async () => {}) });
  const bad = (name, err = new Error("down")) => ({ name, send: vi.fn(async () => { throw err; }) });

  it("succeeds when any channel accepts the lead", async () => {
    const res = await submitLead(lead, { channels: [bad("email"), good("firestore")] });
    expect(res.delivered).toEqual(["firestore"]);
  });

  it("sends to every channel", async () => {
    const a = good("email");
    const b = good("firestore");
    expect((await submitLead(lead, { channels: [a, b] })).delivered).toEqual(["email", "firestore"]);
    expect(a.send).toHaveBeenCalledTimes(1);
    expect(b.send).toHaveBeenCalledTimes(1);
  });

  it("fails only when every channel fails, keeping server field errors", async () => {
    const validation = new ApiError("Please check the highlighted fields.", { status: 400, fields: { email: "Bad email" } });
    await expect(submitLead(lead, { channels: [bad("email"), bad("api", validation)] })).rejects.toBe(validation);
    vi.spyOn(console, "error").mockImplementation(() => {});
    await expect(submitLead(lead, { channels: [bad("email"), bad("firestore")] })).rejects.toThrow(/couldn’t send your message/);
  });

  it("doesn't keep the visitor waiting for a slow or hung channel", async () => {
    vi.useFakeTimers();
    const hung = { name: "email", send: () => new Promise(() => {}) };
    const promise = submitLead(lead, { channels: [hung, good("firestore")] });
    await vi.advanceTimersByTimeAsync(4100); // grace period only, not the 90 s timeout
    await expect(promise).resolves.toEqual({ delivered: ["firestore"] });
    vi.useRealTimers();
  });

  it("drops honeypot spam without sending anything", async () => {
    const a = good("email");
    const res = await submitLead({ ...lead, website: "http://spam" }, { channels: [a] });
    expect(res.delivered).toEqual([]);
    expect(a.send).not.toHaveBeenCalled();
  });

  it("the API channel posts JSON to /api/leads", async () => {
    const fetchImpl = vi.fn(async () => new Response("{}", { status: 201 }));
    await submitLead(lead, { channels: [httpChannel("https://api.example.test/api/leads", "api")], fetchImpl });
    expect(fetchImpl.mock.calls[0][0]).toBe("https://api.example.test/api/leads");
  });
});
