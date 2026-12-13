import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import ChatWidget from "../components/chat/ChatWidget";
import { answerLocally } from "../lib/chatAnswers";
import { REGULATED_SERVICES_NOTICE } from "../data/plans";

describe("instant answers", () => {
  it("quotes the global USD starting prices", () => {
    const { id, text } = answerLocally("How much does it cost?");
    expect(id).toBe("pricing");
    for (const p of ["Website & E-commerce Development: from $499", "AI Automation & AI Agents: from $499", "Custom CRM & Business Software: from $999",
                     "Mobile App Development: from $2,000+", "Digital Marketing & SEO: from $300+/month", "Managed IT & Business Systems: from $199+/month"]) {
      expect(text).toContain(p);
    }
    expect(text).toMatch(/confirmed in a written quotation/);
  });

  it("quotes the exact India plan prices in INR", () => {
    const { id, text } = answerLocally("What are your India plans in rupees?");
    expect(id).toBe("india");
    for (const p of ["₹4,999/month", "₹49,990/year", "₹9,999/month", "₹99,990/year", "₹19,999/month", "₹1,99,990/year", "from ₹30,000/month"]) expect(text).toContain(p);
    expect(text).toMatch(/excluding GST/);
  });

  it("answers international clients honestly about location", () => {
    const { id, text } = answerLocally("Do you work with clients in the UK?");
    expect(id).toBe("international");
    expect(text).toMatch(/don’t have offices outside India/);
  });

  it("explains display-only currency conversion", () => {
    const { id, text } = answerLocally("Can I see prices in GBP?");
    expect(id).toBe("currency");
    expect(text).toMatch(/approximate/);
    expect(text).toMatch(/billing currency/);
  });

  it("never claims to file returns, and includes the regulated-services wording", () => {
    const { id, text } = answerLocally("Can you file my GST returns?");
    expect(id).toBe("regulated");
    expect(text).toContain("We don't file returns or registrations ourselves");
    expect(text).toContain(REGULATED_SERVICES_NOTICE);
  });

  it.each([
    ["I need a CRM for our sales pipeline", "crm"],
    ["Can you manage our Google Workspace email?", "managed"],
    ["Do you build mobile apps?", "mobile"],
    ["Can you automate our workflows with AI?", "ai"],
    ["We want a voice agent for support", "ai-agent"],
    ["Need a Shopify online store", "ecommerce"],
    ["How do I book a consultation?", "book"],
    ["What's your phone number?", "contact"],
    ["Do you work with real estate companies?", "industries"],
  ])("%s -> %s", (q, id) => {
    expect(answerLocally(q).id).toBe(id);
  });

  it("hands off to the team when it has no answer", () => {
    const { id, text } = answerLocally("What's the weather like on Mars?");
    expect(id).toBe("fallback");
    expect(text).toContain("/contact");
    expect(text).toContain("/book-consultation");
  });
});

function renderWidget(props) {
  const user = userEvent.setup();
  render(
    <MemoryRouter>
      <ChatWidget {...props} />
    </MemoryRouter>
  );
  return user;
}

describe("chat widget", () => {
  it("answers instantly from site content when AI isn't configured, with links to pages", async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
    const user = renderWidget({ aiEnabled: false });
    await user.click(screen.getByRole("button", { name: "Chat with us" }));
    expect(screen.getByRole("dialog", { name: "Chat with Devtreez" })).toBeTruthy();
    expect(screen.getByText(/Instant answers/)).toBeTruthy();

    await user.click(screen.getByRole("button", { name: "What are your starting prices?" }));
    expect(await screen.findByText(/Website & E-commerce Development: from \$499/)).toBeTruthy();
    expect(screen.getAllByRole("link", { name: "pricing" })[0].getAttribute("href")).toBe("/pricing");
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("uses the AI assistant when configured", async () => {
    const fetchMock = vi.fn(async () => new Response(JSON.stringify({ sessionId: "11111111-1111-4111-8111-111111111111", reply: "Growth suits a team of 10." }), { status: 200 }));
    vi.stubGlobal("fetch", fetchMock);
    const user = renderWidget({ aiEnabled: true });
    await user.click(screen.getByRole("button", { name: "Chat with us" }));
    expect(screen.getByText(/AI assistant/)).toBeTruthy();
    await user.type(screen.getByLabelText("Your question"), "Which plan for 10 people?{Enter}");
    expect(await screen.findByText("Growth suits a team of 10.")).toBeTruthy();
    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toMatch(/\/api\/chat$/);
    expect(init.method).toBe("POST");
    expect(JSON.parse(init.body)).toEqual({ message: "Which plan for 10 people?" });
  });

  it("falls back to instant answers when the AI is unavailable", async () => {
    vi.stubGlobal("fetch", vi.fn(async () => new Response(JSON.stringify({ error: "Chat is busy right now" }), { status: 503 })));
    const user = renderWidget({ aiEnabled: true });
    await user.click(screen.getByRole("button", { name: "Chat with us" }));
    await user.type(screen.getByLabelText("Your question"), "Do you file GST?{Enter}");
    expect(await screen.findByText(/We don't file returns/)).toBeTruthy();
  });

  it("closes with Escape", async () => {
    const user = renderWidget({ aiEnabled: false });
    await user.click(screen.getByRole("button", { name: "Chat with us" }));
    await user.keyboard("{Escape}");
    await vi.waitFor(() => expect(screen.queryByRole("dialog")).toBeNull(), { timeout: 2000 });
  });

  it("sends the visitor's chat question to the team with their contact details", async () => {
    const fetchMock = vi.fn(async () => new Response(JSON.stringify({ ok: true }), { status: 201 }));
    vi.stubGlobal("fetch", fetchMock);
    const user = renderWidget({ aiEnabled: false });
    await user.click(screen.getByRole("button", { name: "Chat with us" }));
    await user.type(screen.getByLabelText("Your question"), "Can you migrate our Tally data?{Enter}");
    await user.click(await screen.findByRole("button", { name: /Send my question to the team/ }));
    await user.click(screen.getByRole("button", { name: /Send to the team/ }));
    expect(screen.getByText("Please tell us your name.")).toBeTruthy();
    expect(fetchMock).not.toHaveBeenCalled();

    await user.type(screen.getByLabelText("Your name"), "Asha Rao");
    await user.type(screen.getByLabelText("Email"), "asha@example.com");
    await user.click(screen.getByRole("checkbox"));
    await user.click(screen.getByRole("button", { name: /Send to the team/ }));
    expect(await screen.findByText(/Thanks, Asha\. Your message is with our team/)).toBeTruthy();
    const body = JSON.parse(fetchMock.mock.calls[0][1].body);
    expect(body).toMatchObject({ name: "Asha Rao", email: "asha@example.com", source: "chat", consent: true, message: "Can you migrate our Tally data?" });
    expect(fetchMock.mock.calls[0][0]).not.toMatch(/asha/i);
  });
});
