import { Bot, Check, CircleSlash, Scale } from "lucide-react";
import { aiDefinitions, aiExamples, includedInSubscription, plans, REGULATED_SERVICES_NOTICE, separatelyQuoted } from "../../data/plans";

/** Regulated-services wording, shown on pricing, the compliance solution, FAQ and terms. */
export function RegulatedNotice({ className = "" }) {
  return (
    <aside aria-label="Regulated services" className={`flex gap-3 rounded-2xl border border-white/15 bg-white/[0.03] p-5 text-sm text-gray-300 leading-relaxed ${className}`}>
      <Scale size={20} className="shrink-0 mt-0.5 text-aqua" aria-hidden="true" />
      <p data-testid="regulated-notice">{REGULATED_SERVICES_NOTICE}</p>
    </aside>
  );
}

/** What a subscription includes vs what always starts separately. */
export function StartsSeparately({ headingLevel = 3 }) {
  const H = `h${headingLevel}`;
  return (
    <div className="grid lg:grid-cols-[1fr_1.6fr] gap-6">
      <div className="rounded-3xl border border-brand/30 bg-brand/[0.06] p-7">
        <H className="flex items-center gap-2 font-display text-xl font-semibold">
          <Check className="text-brand" size={20} aria-hidden="true" /> Included in every subscription
        </H>
        <ul className="mt-5 space-y-3 text-gray-200">
          {includedInSubscription.map((item) => (
            <li key={item} className="flex gap-2.5">
              <Check size={16} className="shrink-0 mt-1 text-brand" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="rounded-3xl border border-white/10 bg-surface p-7">
        <H className="flex items-center gap-2 font-display text-xl font-semibold">
          <CircleSlash className="text-volt" size={20} aria-hidden="true" /> Always quoted separately or passed through
        </H>
        <div className="mt-5 grid sm:grid-cols-3 gap-6">
          {separatelyQuoted.map((g) => (
            <div key={g.group}>
              <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">{g.group}</p>
              <ul className="mt-3 space-y-2 text-sm text-gray-200">
                {g.items.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-volt" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/** AI allowance per plan, definitions and limits. Always visible, never hidden behind a toggle. */
export function AiAllowance({ headingLevel = 3, showExamples = true }) {
  const H = `h${headingLevel}`;
  return (
    <div className="space-y-6">
      <ul className="grid sm:grid-cols-2 xl:grid-cols-4 gap-4" aria-label="AI allowance by plan">
        {plans.map((p) => (
          <li key={p.id} className={`rounded-3xl border p-6 ${p.featured ? "border-brand/50 bg-brand/[0.06]" : "border-white/10 bg-surface"}`}>
            <H className="flex items-center gap-2 font-display text-lg font-semibold">
              <Bot size={18} className="text-brand" aria-hidden="true" /> {p.name}
            </H>
            <ul className="mt-4 space-y-2 text-sm text-gray-200" data-testid={`ai-${p.id}`}>
              <li>{p.ai.workflows}</li>
              <li>{p.ai.actions}</li>
              {p.ai.assistant && <li>{p.ai.assistant}</li>}
            </ul>
          </li>
        ))}
      </ul>

      {showExamples && (
        <ul className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4" aria-label="Examples of AI workflows">
          {aiExamples.map((e) => (
            <li key={e.title} className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
              <p className="font-semibold">{e.title}</p>
              <p className="mt-1.5 text-sm text-gray-300">{e.text}</p>
              <p className="mt-3 text-xs text-gray-400">Available from {e.plan}</p>
            </li>
          ))}
        </ul>
      )}

      <dl className="grid md:grid-cols-2 gap-4 text-sm" data-testid="ai-definitions">
        {[
          ["What is an AI action?", aiDefinitions.action],
          ["What is an active workflow?", aiDefinitions.workflow],
          ["What’s excluded", aiDefinitions.exclusions],
          ["Usage above your allowance", aiDefinitions.overage],
        ].map(([term, def]) => (
          <div key={term} className="rounded-2xl border border-white/10 bg-surface p-5">
            <dt className="font-semibold text-white">{term}</dt>
            <dd className="mt-1.5 text-gray-300 leading-relaxed">{def}</dd>
          </div>
        ))}
        <div className="md:col-span-2 rounded-2xl border border-aqua/30 bg-aqua/[0.06] p-5">
          <dt className="font-semibold text-white">Human in control</dt>
          <dd className="mt-1.5 text-gray-300 leading-relaxed">{aiDefinitions.limits}</dd>
        </div>
      </dl>
    </div>
  );
}
