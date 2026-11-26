import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import LeadForm from "../components/forms/LeadForm";
import { validateLead } from "../components/forms/leadSchema";

function setup(props = {}) {
  const user = userEvent.setup();
  render(
    <MemoryRouter>
      <LeadForm {...props} />
    </MemoryRouter>
  );
  return user;
}

const ok = (body = { ok: true }) => Promise.resolve(new Response(JSON.stringify(body), { status: 201, headers: { "Content-Type": "application/json" } }));

async function fillValid(user) {
  await user.type(screen.getByLabelText("Your name"), "Asha Rao");
  await user.type(screen.getByLabelText("Work email"), "asha@example.com");
  await user.type(screen.getByLabelText(/Mobile \/ WhatsApp/), "+91 98765 43210");
  await user.type(screen.getByLabelText("Company"), "Rao Traders");
  await user.type(screen.getByLabelText("What’s getting in the way of growth?"), "Leads from WhatsApp keep getting lost.");
  await user.click(screen.getByRole("checkbox", { name: /I agree/ }));
}

describe("lead form", () => {
  it("uses POST and labels every field", () => {
    setup();
    const form = document.querySelector("form");
    expect(form.getAttribute("method")).toBe("post");
    for (const label of ["Your name", "Work email", "Company", "City and country (optional)", "Business type (optional)", "Team size (optional)", "Current tools (optional)"]) {
      expect(screen.getByLabelText(label)).toBeTruthy();
    }
    expect(screen.getByRole("group", { name: /What do you need help with/ })).toBeTruthy();
    expect(screen.getByRole("group", { name: "How should we reply?" })).toBeTruthy();
    expect(screen.getByRole("link", { name: "privacy policy" }).getAttribute("href")).toBe("/privacy");
  });

  it("shows field errors and sends nothing when invalid", async () => {
    const fetchMock = vi.fn(ok);
    vi.stubGlobal("fetch", fetchMock);
    const user = setup();
    await user.click(screen.getByRole("button", { name: /Send enquiry/ }));
    expect(fetchMock).not.toHaveBeenCalled();
    expect(screen.getByLabelText("Your name").getAttribute("aria-invalid")).toBe("true");
    expect(screen.getByText("Please enter a valid work email.")).toBeTruthy();
    expect(screen.getByText("Please agree so we can reply to your enquiry.")).toBeTruthy();
  });

  it("requires a phone number for a call or WhatsApp reply", () => {
    const base = { name: "A", email: "a@b.co", phone: "", company: "C", message: "Something long enough", consent: true, preferredTimes: "" };
    expect(validateLead({ ...base, preferredReply: "email" })).toEqual({});
    expect(validateLead({ ...base, preferredReply: "whatsapp" }).phone).toBeTruthy();
    expect(validateLead({ ...base, phone: "12ab" , preferredReply: "email" }).phone).toBeTruthy();
    expect(validateLead({ ...base, message: "", preferredTimes: "" , preferredReply: "email" }, { variant: "review" }).preferredTimes).toBeTruthy();
  });

  it("POSTs JSON with the details in the body (no PII in the URL) and shows success", async () => {
    const fetchMock = vi.fn(ok);
    vi.stubGlobal("fetch", fetchMock);
    const user = setup();
    await fillValid(user);
    await user.click(screen.getByRole("checkbox", { name: "CRM, sales & operations" }));
    await user.click(screen.getByRole("button", { name: /Send enquiry/ }));

    expect(await screen.findByText(/Thanks, Asha\. We’ve got it\./)).toBeTruthy();
    expect(fetchMock).toHaveBeenCalledTimes(1);
    const [url, init] = fetchMock.mock.calls[0];
    expect(init.method).toBe("POST");
    expect(url).not.toMatch(/asha|98765|Rao|@/i);
    const body = JSON.parse(init.body);
    expect(body).toMatchObject({
      name: "Asha Rao",
      email: "asha@example.com",
      phone: "+91 98765 43210",
      company: "Rao Traders",
      needs: ["crm-operations"],
      consent: true,
      source: "contact",
      formId: "contact",
      preferredReply: "email",
    });
    expect(body).toHaveProperty("attribution");
    expect(body).toHaveProperty("page");
  });

  it("shows the server's message and field errors when the API rejects the lead", async () => {
    vi.stubGlobal("fetch", vi.fn(() => Promise.resolve(new Response(JSON.stringify({ error: "Please check the highlighted fields.", fields: { email: "That email domain can’t receive mail." } }), { status: 400 }))));
    const user = setup();
    await fillValid(user);
    await user.click(screen.getByRole("button", { name: /Send enquiry/ }));
    expect((await screen.findByRole("alert")).textContent).toBe("Please check the highlighted fields.");
    expect(screen.getByText("That email domain can’t receive mail.")).toBeTruthy();
  });

  it("explains a network failure without losing what was typed", async () => {
    vi.stubGlobal("fetch", vi.fn(() => Promise.reject(new TypeError("Failed to fetch"))));
    const user = setup();
    await fillValid(user);
    await user.click(screen.getByRole("button", { name: /Send enquiry/ }));
    expect((await screen.findByRole("alert")).textContent).toMatch(/couldn’t send your message/);
    expect(screen.getByLabelText("Your name").value).toBe("Asha Rao");
  });

  it("review variant asks for preferred times and never claims a confirmed booking", async () => {
    const fetchMock = vi.fn(ok);
    vi.stubGlobal("fetch", fetchMock);
    const user = setup({ variant: "review", formId: "book_review", source: "review-request", submitLabel: "Request my review" });
    await user.type(screen.getByLabelText("Your name"), "Asha Rao");
    await user.type(screen.getByLabelText("Work email"), "asha@example.com");
    await user.type(screen.getByLabelText("Company"), "Rao Traders");
    await user.click(screen.getByRole("button", { name: /Request my review/ }));
    expect(screen.getByText("Tell us a few days and times that suit you.")).toBeTruthy();

    await user.type(screen.getByLabelText("Preferred days and times (IST)"), "Tue afternoon");
    await user.click(screen.getByRole("checkbox", { name: /I agree/ }));
    await user.click(screen.getByRole("button", { name: /Request my review/ }));
    expect((await screen.findByRole("status")).textContent).toMatch(/not a confirmed booking/);
    expect(JSON.parse(fetchMock.mock.calls[0][1].body)).toMatchObject({ source: "review-request", preferredTimes: "Tue afternoon" });
  });
});
