import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import ChatWidget from "../components/chat/ChatWidget";
import { answerLocally } from "../lib/chatAnswers";
import { REGULATED_SERVICES_NOTICE } from "../data/plans";

describe("instant answers", () => {
  it("quotes the exact plan prices", () => {
    const { id, text } = answerLocally("How much do your plans cost?");
    expect(id).toBe("pricing");
    for (const p of ["₹4,999/month", "₹49,990/year", "₹9,999/month", "₹99,990/year", "₹19,999/month", "₹1,99,990/year", "from ₹30,000 or $599/month",
                     "$99/month", "$990/year", "$199/month", "$1,990/year", "$399/month", "$3,990/year"]) {
      expect(text).toContain(p);
    }
    expect(text).toMatch(/excluding GST/);
    expect(text).toMatch(/excluding applicable taxes/);
  });

  it("answers international clients", () => {
    const { id, text } = answerLocally("Do you work with clients in the UK?");
    expect(id).toBe("international");
    expect(text).toContain("$99");
  });

  it("never claims to file returns, and includes the regulated-services wording", () => {
    const { id, text } = answerLocally("Can you file my GST returns?");
    expect(id).toBe("regulated");
    expect(text).toContain("We don't file returns");
    expect(text).toContain(REGULATED_SERVICES_NOTICE);
  });

  it.each([
    ["I need a CRM for follow-ups", "crm"],
    ["Can you set up Google Workspace email?", "it"],
    ["Do you build mobile apps?", "software"],
    ["Can AI automate our lead routing?", "ai"],
    ["How do I book a free review?", "book"],
    ["What's your phone number?", "contact"],
    ["Can we cancel the plan later?", "cancel"],
  ])("%s -> %s", (q, id) => {
    expect(answerLocally(q).id).toBe(id);
  });

  it("hands off to the team when it has no answer", () => {
    const { id, text } = answerLocally("What's the weather like on Mars?");
    expect(id).toBe("fallback");
    expect(text).toContain("/contact");
    expect(text).toContain("/book-business-systems-review");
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

    await user.click(screen.getByRole("button", { name: "What do your plans cost?" }));
    expect(await screen.findByText(/Essential: ₹4,999\/month/)).toBeTruthy();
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
