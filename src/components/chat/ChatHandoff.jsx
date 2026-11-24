import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Loader2, Send } from "lucide-react";
import { submitLead } from "../../lib/leads";
import { track } from "../../lib/analytics";
import { validateLead } from "../forms/leadSchema";

const input =
  "w-full min-h-11 rounded-xl border border-white/15 bg-white/5 px-3 text-sm text-white placeholder:text-gray-400 focus:outline-none focus:border-brand aria-[invalid=true]:border-red-400";

/**
 * "Message the team" inside the chat: sends the visitor's chat questions plus their contact
 * details as a lead (email to the team and/or saved in the database).
 */
export default function ChatHandoff({ question, onSent, onCancel }) {
  const [form, setForm] = useState({ name: "", email: "", phone: "", consent: false });
  const [errors, setErrors] = useState({});
  const [sending, setSending] = useState(false);
  const [serverError, setServerError] = useState("");
  const started = useRef(false);
  const onStart = () => {
    if (started.current) return;
    started.current = true;
    track("lead_form_start", { form_id: "chat" });
  };
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: k === "consent" ? e.target.checked : e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    const lead = { ...form, company: "", message: question, preferredReply: "email", preferredTimes: "" };
    const found = validateLead(lead, { variant: "chat" });
    setErrors(found);
    setServerError("");
    if (Object.keys(found).length) {
      track("lead_form_error", { form_id: "chat", error_type: "validation", field_count: Object.keys(found).length });
      return;
    }
    setSending(true);
    try {
      await submitLead({ name: form.name, email: form.email, phone: form.phone, message: question, consent: true, preferredReply: "email", source: "chat", formId: "chat" });
      track("lead_form_submit", { form_id: "chat" });
      onSent(form.name.trim().split(/\s+/)[0]);
    } catch (err) {
      setServerError(err.message);
      track("lead_form_error", { form_id: "chat", error_type: err.status ? "server" : "network" });
    } finally {
      setSending(false);
    }
  };

  const err = (k) => errors[k] && <p id={`chat-${k}-error`} className="mt-1 text-xs text-red-400">{errors[k]}</p>;

  return (
    <form onSubmit={submit} onFocus={onStart} noValidate className="space-y-2.5 rounded-2xl border border-white/10 p-3" aria-label="Message the team">
      <p className="text-sm font-semibold">Send your question to our team</p>
      <p className="text-xs text-gray-400">We’ll reply by email within one business day.</p>
      <div>
        <label htmlFor="chat-name" className="sr-only">Your name</label>
        <input id="chat-name" className={input} placeholder="Your name" autoComplete="name" value={form.name} onChange={set("name")} aria-invalid={errors.name ? "true" : undefined} aria-describedby={errors.name ? "chat-name-error" : undefined} />
        {err("name")}
      </div>
      <div>
        <label htmlFor="chat-email" className="sr-only">Email</label>
        <input id="chat-email" type="email" inputMode="email" className={input} placeholder="Email" autoComplete="email" value={form.email} onChange={set("email")} aria-invalid={errors.email ? "true" : undefined} aria-describedby={errors.email ? "chat-email-error" : undefined} />
        {err("email")}
      </div>
      <div>
        <label htmlFor="chat-phone" className="sr-only">Mobile / WhatsApp (optional)</label>
        <input id="chat-phone" type="tel" inputMode="tel" className={input} placeholder="Mobile / WhatsApp (optional)" autoComplete="tel" value={form.phone} onChange={set("phone")} aria-invalid={errors.phone ? "true" : undefined} aria-describedby={errors.phone ? "chat-phone-error" : undefined} />
        {err("phone")}
      </div>
      <label className="flex items-start gap-2 text-xs text-gray-300 cursor-pointer">
        <input type="checkbox" checked={form.consent} onChange={set("consent")} className="mt-0.5 h-4 w-4 shrink-0 accent-[#22c55e]" aria-invalid={errors.consent ? "true" : undefined} />
        <span>
          Devtreez may use these details to reply, as in the <Link to="/privacy" className="text-brand underline">privacy policy</Link>.
        </span>
      </label>
      {err("consent")}
      {err("message")}
      {serverError && <p role="alert" className="text-xs text-red-400">{serverError}</p>}
      <div className="flex gap-2">
        <button type="submit" disabled={sending} className="flex min-h-11 flex-1 items-center justify-center gap-2 rounded-full bg-brand px-4 text-sm font-semibold text-on-brand hover:bg-volt disabled:opacity-60 cursor-pointer">
          {sending ? <Loader2 size={16} className="animate-spin" aria-hidden="true" /> : <Send size={15} aria-hidden="true" />} {sending ? "Sending…" : "Send to the team"}
        </button>
        <button type="button" onClick={onCancel} className="min-h-11 rounded-full border border-white/15 px-4 text-sm text-gray-200 hover:border-white/30 cursor-pointer">
          Cancel
        </button>
      </div>
    </form>
  );
}
