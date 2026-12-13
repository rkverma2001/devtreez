import { useState } from "react";
import { Flame, Mail, Phone, Plus, Snowflake, ThermometerSun } from "lucide-react";
import DemoFrame from "./DemoFrame";

// Simulated AI lead scoring: a transparent rule set stands in for a model so visitors can see
// the kind of reasoning an AI qualification step would show a sales team.
const SIGNALS = [
  { test: /budget|\$|usd|₹|quote|pricing|price/i, points: 20, reason: "Mentions budget or pricing" },
  { test: /asap|urgent|this week|this month|immediately|soon/i, points: 20, reason: "Wants to start soon" },
  { test: /crm|automation|ai|agent|website|app|ecommerce|e-commerce|software/i, points: 15, reason: "Matches a service we offer" },
  { test: /team|company|business|clients|customers|staff/i, points: 10, reason: "Describes a business need" },
  { test: /call|meeting|demo|consultation/i, points: 15, reason: "Asks for a call" },
];

function scoreLead(text) {
  const reasons = SIGNALS.filter((s) => s.test.test(text));
  const score = Math.min(100, 20 + reasons.reduce((t, s) => t + s.points, 0) + Math.min(10, Math.floor(text.length / 40)));
  const band = score >= 70 ? "hot" : score >= 45 ? "warm" : "cold";
  return { score, band, reasons: reasons.map((r) => r.reason) };
}

const SEED = [
  { id: 1, name: "Olivia (Retail, UK)", channel: "Website form", text: "We need an e-commerce store with a CRM integration. Budget around $3,000, want to start this month." },
  { id: 2, name: "Ahmed (Real estate, UAE)", channel: "WhatsApp", text: "Looking for WhatsApp automation for property enquiries. Can we book a call?" },
  { id: 3, name: "Priya (Consulting, India)", channel: "Email", text: "Just exploring options for a website refresh next year." },
];

const BAND = {
  hot: { icon: Flame, label: "Hot", cls: "text-red-400 border-red-400/40", action: "Call within the hour and share a proposal outline." },
  warm: { icon: ThermometerSun, label: "Warm", cls: "text-yellow-300 border-yellow-300/40", action: "Send a tailored reply and offer a consultation slot." },
  cold: { icon: Snowflake, label: "Cold", cls: "text-aqua border-aqua/40", action: "Add to a nurture sequence with helpful resources." },
};

export default function LeadManagementDemo() {
  const [leads, setLeads] = useState(() => SEED.map((l) => ({ ...l, ...scoreLead(l.text) })));
  const [selected, setSelected] = useState(1);
  const [draft, setDraft] = useState("");
  const active = leads.find((l) => l.id === selected) ?? leads[0];
  const band = BAND[active.band];

  const add = (e) => {
    e.preventDefault();
    if (draft.trim().length < 5) return;
    const lead = { id: Date.now(), name: "New enquiry", channel: "Website form", text: draft.trim(), ...scoreLead(draft) };
    setLeads((l) => [lead, ...l]);
    setSelected(lead.id);
    setDraft("");
  };

  return (
    <DemoFrame title="AI Lead Management · inbox and scoring">
      <div className="grid gap-5 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <form onSubmit={add} className="flex gap-2">
            <label htmlFor="lead-draft" className="sr-only">Type an enquiry to score</label>
            <input
              id="lead-draft"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="Type an enquiry, e.g. “Need a CRM, budget $2k, ASAP”"
              className="min-h-11 flex-1 min-w-0 rounded-full border border-white/15 bg-white/5 px-4 text-sm focus:border-brand focus:outline-none"
            />
            <button type="submit" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand text-on-brand cursor-pointer" aria-label="Score this enquiry">
              <Plus size={18} aria-hidden="true" />
            </button>
          </form>
          <ul className="mt-4 space-y-2" aria-label="Leads">
            {leads.map((l) => {
              const b = BAND[l.band];
              return (
                <li key={l.id}>
                  <button
                    type="button"
                    onClick={() => setSelected(l.id)}
                    aria-pressed={l.id === active.id}
                    className={`w-full rounded-2xl border p-3 text-left transition-colors cursor-pointer ${l.id === active.id ? "border-brand/60 bg-brand/10" : "border-white/10 hover:border-white/25"}`}
                  >
                    <span className="flex items-center justify-between gap-2">
                      <span className="text-sm font-semibold">{l.name}</span>
                      <span className={`rounded-full border px-2 py-0.5 text-xs font-semibold ${b.cls}`}>{l.score}</span>
                    </span>
                    <span className="mt-1 block truncate text-xs text-gray-400">{l.channel} · {l.text}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
        <div className="rounded-2xl border border-white/10 p-5" aria-live="polite">
          <p className="text-xs uppercase tracking-wider text-gray-400">{active.channel}</p>
          <p className="mt-1 font-display text-lg font-semibold">{active.name}</p>
          <p className="mt-3 text-sm text-gray-300 leading-relaxed">“{active.text}”</p>
          <div className="mt-5 flex items-center gap-3">
            <span className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-sm font-semibold ${band.cls}`}>
              <band.icon size={15} aria-hidden="true" /> {band.label} · {active.score}/100
            </span>
          </div>
          <div className="mt-3 h-2 rounded-full bg-white/10 overflow-hidden" aria-hidden="true">
            <div className="h-full bg-brand transition-all duration-500" style={{ width: `${active.score}%` }} />
          </div>
          <p className="mt-5 text-xs font-semibold uppercase tracking-wider text-gray-400">Why this score</p>
          <ul className="mt-2 space-y-1 text-sm text-gray-200">
            {active.reasons.length ? active.reasons.map((r) => <li key={r}>• {r}</li>) : <li>• Few buying signals yet</li>}
          </ul>
          <p className="mt-5 text-xs font-semibold uppercase tracking-wider text-gray-400">Suggested next step</p>
          <p className="mt-2 text-sm text-gray-200">{band.action}</p>
          <div className="mt-4 flex gap-2 text-xs text-gray-400">
            <span className="inline-flex items-center gap-1"><Mail size={13} aria-hidden="true" /> Draft reply ready</span>
            <span className="inline-flex items-center gap-1"><Phone size={13} aria-hidden="true" /> Assigned to sales</span>
          </div>
        </div>
      </div>
    </DemoFrame>
  );
}
