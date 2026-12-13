import { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import DemoFrame from "./DemoFrame";

// A custom CRM pipeline with simulated deals. Stage moves use buttons (keyboard-friendly)
// and the KPIs recalculate instantly.
const STAGES = ["Lead", "Qualified", "Proposal", "Won", "Lost"];
const SEED = [
  { id: 1, name: "Northwind Retail", owner: "Sam", value: 4200, stage: "Lead" },
  { id: 2, name: "Harbor Logistics", owner: "Aisha", value: 9800, stage: "Qualified" },
  { id: 3, name: "Bluebell Clinic", owner: "Sam", value: 2600, stage: "Proposal" },
  { id: 4, name: "Atlas Recruiting", owner: "Aisha", value: 6400, stage: "Proposal" },
  { id: 5, name: "Cedar Education", owner: "Leo", value: 3900, stage: "Won" },
  { id: 6, name: "Maple Realty", owner: "Leo", value: 7200, stage: "Lead" },
  { id: 7, name: "Orbit Consulting", owner: "Sam", value: 1800, stage: "Lost" },
];
const money = (n) => new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(n);

export default function CrmDashboardDemo() {
  const [deals, setDeals] = useState(SEED);
  const [owner, setOwner] = useState("All");
  const visible = deals.filter((d) => owner === "All" || d.owner === owner);

  const kpis = useMemo(() => {
    const open = visible.filter((d) => !["Won", "Lost"].includes(d.stage));
    const won = visible.filter((d) => d.stage === "Won");
    const closed = visible.filter((d) => ["Won", "Lost"].includes(d.stage));
    return {
      pipeline: open.reduce((t, d) => t + d.value, 0),
      won: won.reduce((t, d) => t + d.value, 0),
      winRate: closed.length ? Math.round((won.length / closed.length) * 100) : 0,
      open: open.length,
    };
  }, [visible]);

  const move = (id, dir) =>
    setDeals((ds) => ds.map((d) => (d.id === id ? { ...d, stage: STAGES[Math.min(STAGES.length - 1, Math.max(0, STAGES.indexOf(d.stage) + dir))] } : d)));

  return (
    <DemoFrame title="Custom CRM Dashboard · sales pipeline">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 flex-1" aria-live="polite">
          {[
            ["Open pipeline", money(kpis.pipeline)],
            ["Won", money(kpis.won)],
            ["Win rate", `${kpis.winRate}%`],
            ["Open deals", kpis.open],
          ].map(([label, value]) => (
            <div key={label} className="rounded-2xl border border-white/10 p-3">
              <p className="text-xs text-gray-400">{label}</p>
              <p className="mt-1 font-display text-lg font-semibold tabular-nums">{value}</p>
            </div>
          ))}
        </div>
        <label className="text-sm text-gray-300">
          <span className="sr-only">Owner</span>
          <select value={owner} onChange={(e) => setOwner(e.target.value)} className="min-h-11 rounded-full border border-white/15 bg-transparent px-4 text-sm">
            {["All", "Sam", "Aisha", "Leo"].map((o) => (
              <option key={o} value={o} className="bg-ink">{o === "All" ? "All owners" : o}</option>
            ))}
          </select>
        </label>
      </div>
      <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {STAGES.map((stage) => {
          const items = visible.filter((d) => d.stage === stage);
          return (
            <section key={stage} aria-label={`${stage} stage`} className="rounded-2xl border border-white/10 p-3 min-h-32">
              <p className="flex justify-between text-xs font-semibold uppercase tracking-wider text-gray-400">
                {stage} <span>{items.length}</span>
              </p>
              <ul className="mt-2 space-y-2">
                {items.map((d) => (
                  <li key={d.id} className="rounded-xl border border-white/10 bg-white/5 p-2.5">
                    <p className="text-sm font-semibold leading-tight">{d.name}</p>
                    <p className="text-xs text-gray-400">{money(d.value)} · {d.owner}</p>
                    <div className="mt-2 flex justify-between">
                      <button type="button" onClick={() => move(d.id, -1)} disabled={stage === STAGES[0]} aria-label={`Move ${d.name} back`}
                        className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 cursor-pointer disabled:opacity-30">
                        <ChevronLeft size={14} aria-hidden="true" />
                      </button>
                      <button type="button" onClick={() => move(d.id, 1)} disabled={stage === STAGES.at(-1)} aria-label={`Move ${d.name} forward`}
                        className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 cursor-pointer disabled:opacity-30">
                        <ChevronRight size={14} aria-hidden="true" />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
    </DemoFrame>
  );
}
