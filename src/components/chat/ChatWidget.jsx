import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { Loader2, Mail, MessageCircle, RotateCcw, Send, X } from "lucide-react";
import { api } from "../../lib/api";
import { answerLocally } from "../../lib/chatAnswers";
import { leadsEnabled } from "../../lib/leads";
import ChatHandoff from "./ChatHandoff";

const STORAGE_KEY = "devtreez-chat";
const GREETING = {
  role: "assistant",
  text: "Hi! Ask me about our services and starting prices, AI automation, custom software and apps, working with international clients, or our India plans.",
};
const SUGGESTIONS = ["What are your starting prices?", "Can you build an AI agent?", "Do you work with clients outside India?", "How do I book a consultation?"];

const load = () => {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? null;
  } catch {
    return null;
  }
};
const save = (value) => {
  try {
    if (value) localStorage.setItem(STORAGE_KEY, JSON.stringify(value));
    else localStorage.removeItem(STORAGE_KEY);
  } catch {
    /* storage unavailable (private mode): the chat still works for this page view */
  }
};

// Turn site paths in answers (e.g. /pricing, /solutions/crm-operations) into links.
const PAGES = "book-business-systems-review|book-consultation|pricing|services(?:\\/[a-z-]+)?|industries(?:\\/[a-z-]+)?|india(?:\\/plans)?|solutions(?:\\/[a-z-]+)?|how-it-works|who-we-help|work|contact|about|privacy";
const PATH = new RegExp(`(\\/(?:${PAGES}))(?![\\w-])`);
const IS_PATH = new RegExp(`^\\/(?:${PAGES})$`);
const label = (path) =>
  ({ "/book-business-systems-review": "book a free review", "/book-consultation": "book a free consultation", "/india/plans": "India plans" })[path] ??
  path.split("/").pop().replace(/-/g, " ");

function RichText({ text, onNavigate }) {
  return text.split(PATH).map((part, i) =>
    IS_PATH.test(part) ? (
      <Link key={i} to={part} onClick={onNavigate} className="text-brand font-medium underline underline-offset-2 hover:text-volt">
        {label(part)}
      </Link>
    ) : (
      <span key={i}>{part}</span>
    )
  );
}

/**
 * Website chat. With `aiEnabled` (the API has a Claude key) questions go to the AI assistant;
 * otherwise, or if the AI is unreachable, it gives instant answers from the site's own content.
 * Chat text is never sent to analytics.
 */
export default function ChatWidget({ aiEnabled = false }) {
  const [open, setOpen] = useState(false);
  // The panel is closed in the pre-rendered HTML, so restoring here can't cause a hydration mismatch.
  const [messages, setMessages] = useState(() => load()?.messages ?? [GREETING]);
  const [sessionId, setSessionId] = useState(() => load()?.sessionId ?? null);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const [handoff, setHandoff] = useState(false);
  const listRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    listRef.current?.scrollTo?.({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, sending, open, handoff]);

  const userQuestions = messages.filter((m) => m.role === "user").slice(-5).map((m) => m.text).join("\n\n");

  const handedOff = (firstName) => {
    const next = [
      ...messages,
      { role: "assistant", text: `Thanks, ${firstName}. Your message is with our team and we’ll reply by email within one business day.`, source: "handoff" },
    ];
    setMessages(next);
    setHandoff(false);
    save({ sessionId, messages: next });
  };

  const send = async (raw) => {
    const message = raw.trim();
    if (!message || sending) return;
    const withUser = [...messages, { role: "user", text: message }];
    setMessages(withUser);
    setInput("");
    setSending(true);

    let reply;
    let nextSession = sessionId;
    if (aiEnabled) {
      try {
        const res = await api.post("/api/chat", { message, ...(sessionId && { sessionId }) });
        reply = { role: "assistant", text: res.reply, source: "ai" };
        nextSession = res.sessionId;
      } catch {
        // AI busy, asleep or unreachable: answer from the site's content instead of failing.
        reply = { role: "assistant", text: answerLocally(message).text, source: "instant" };
      }
    } else {
      await new Promise((r) => setTimeout(r, 350)); // a beat, so the answer doesn't feel jumpy
      reply = { role: "assistant", text: answerLocally(message).text, source: "instant" };
    }

    const next = [...withUser, reply];
    setMessages(next);
    setSessionId(nextSession);
    save({ sessionId: nextSession, messages: next });
    setSending(false);
  };

  const reset = () => {
    setHandoff(false);
    setMessages([GREETING]);
    setSessionId(null);
    save(null);
  };

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-label="Chat with Devtreez"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.2 }}
            className="fixed z-[65] bottom-24 right-3 sm:right-6 w-[calc(100vw-1.5rem)] sm:w-[390px] h-[min(580px,calc(100svh-8rem))] flex flex-col rounded-3xl border border-white/10 bg-surface shadow-2xl shadow-black/30 overflow-hidden"
          >
            <div className="flex items-center gap-3 px-5 py-4 border-b border-white/10">
              <img src="/images/devtreez-logo.webp" alt="" width="36" height="36" className="h-9 w-9 object-contain" />
              <div className="flex-1 min-w-0">
                <p className="font-semibold leading-tight">Devtreez assistant</p>
                <p className="text-xs text-gray-400">
                  {aiEnabled ? "AI assistant · a person can take over any time" : "Instant answers · our team replies within one business day"}
                </p>
              </div>
              <button type="button" onClick={reset} aria-label="Start a new chat" title="New chat" className="flex h-11 w-11 items-center justify-center rounded-full text-gray-400 hover:bg-white/10 hover:text-white cursor-pointer">
                <RotateCcw size={16} aria-hidden="true" />
              </button>
              <button type="button" onClick={() => setOpen(false)} aria-label="Close chat" className="flex h-11 w-11 items-center justify-center rounded-full text-gray-400 hover:bg-white/10 hover:text-white cursor-pointer">
                <X size={20} aria-hidden="true" />
              </button>
            </div>

            <div ref={listRef} className="flex-1 overflow-y-auto p-4 space-y-3" aria-live="polite">
              {messages.map((m, i) => (
                <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                  <p
                    className={`max-w-[88%] whitespace-pre-line px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${
                      m.role === "user" ? "bg-brand text-on-brand rounded-br-sm" : "bg-white/5 border border-white/10 text-gray-200 rounded-bl-sm"
                    }`}
                  >
                    {m.role === "assistant" ? <RichText text={m.text} onNavigate={() => setOpen(false)} /> : m.text}
                  </p>
                </div>
              ))}
              {sending && (
                <p className="flex items-center gap-2 text-sm text-gray-400">
                  <Loader2 size={14} className="animate-spin" aria-hidden="true" /> {aiEnabled ? "Thinking…" : "Looking that up…"}
                </p>
              )}
              {handoff && <ChatHandoff question={userQuestions} onSent={handedOff} onCancel={() => setHandoff(false)} />}
              {leadsEnabled && !handoff && !sending && userQuestions && messages.at(-1)?.source !== "handoff" && (
                <button
                  type="button"
                  onClick={() => setHandoff(true)}
                  className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-brand/40 px-3 py-1.5 text-xs font-medium text-brand hover:bg-brand/10 cursor-pointer"
                >
                  <Mail size={14} aria-hidden="true" /> Send my question to the team
                </button>
              )}
              {messages.length === 1 && !sending && (
                <div className="flex flex-wrap gap-2 pt-1">
                  {SUGGESTIONS.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => send(s)}
                      className="min-h-9 px-3 py-1.5 rounded-full border border-white/15 text-xs text-gray-200 hover:border-brand/60 hover:text-brand cursor-pointer"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                send(input);
              }}
              className="flex gap-2 p-3 border-t border-white/10"
            >
              <label htmlFor="chat-input" className="sr-only">Your question</label>
              <input
                id="chat-input"
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                maxLength={2000}
                autoComplete="off"
                placeholder="Ask about plans, prices, services…"
                className="flex-1 min-w-0 min-h-11 bg-white/5 border border-white/15 rounded-full px-4 text-sm focus:outline-none focus:border-brand"
              />
              <button
                type="submit"
                disabled={sending || !input.trim()}
                aria-label="Send"
                className="h-11 w-11 shrink-0 rounded-full bg-brand text-on-brand flex items-center justify-center cursor-pointer hover:bg-volt disabled:opacity-50 disabled:cursor-default"
              >
                <Send size={16} aria-hidden="true" />
              </button>
            </form>
            <p className="px-4 pb-3 -mt-1 text-[11px] text-gray-400 text-center">
              {aiEnabled ? "AI answers can be wrong. " : ""}Please don’t share passwords or payment details here.
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label={open ? "Close chat" : "Chat with us"}
        aria-expanded={open}
        className="fixed z-[65] bottom-5 right-4 sm:right-6 h-14 w-14 rounded-full bg-brand text-on-brand flex items-center justify-center shadow-lg shadow-black/25 hover:bg-volt transition-colors cursor-pointer"
      >
        {open ? <X size={24} aria-hidden="true" /> : <MessageCircle size={24} aria-hidden="true" />}
      </button>
    </>
  );
}
