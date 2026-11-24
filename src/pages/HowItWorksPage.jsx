import { Check } from "lucide-react";
import PageHero from "../components/ui/PageHero";
import Section from "../components/ui/Section";
import Reveal from "../components/ui/Reveal";
import ReviewCta from "../components/cta/ReviewCta";
import { journey, operatingSteps, workingRules } from "../data/siteContent";

export default function HowItWorksPage() {
  return (
    <>
      <PageHero
        eyebrow="How it works"
        title="A practical operating rhythm"
        highlight="for your business."
        description="Assess, prioritise, set up and coordinate, manage, then review and improve. The same rhythm every month, with one accountable team."
      />

      <Section id="steps" eyebrow="The rhythm" title="Five steps, repeated every month.">
        <ol className="relative space-y-6 border-l border-white/10 pl-6 sm:pl-10">
          {operatingSteps.map((step, i) => {
            const Icon = step.icon;
            return (
              <li key={step.title} className="relative">
                <span className="absolute -left-[2.35rem] sm:-left-[3.35rem] top-6 flex h-9 w-9 items-center justify-center rounded-full border border-brand/50 bg-ink text-sm font-bold text-brand">
                  {i + 1}
                </span>
                <Reveal>
                  <div className="rounded-3xl border border-white/10 bg-surface p-6 sm:p-8">
                    <h3 className="flex items-center gap-3 font-display text-xl sm:text-2xl font-semibold">
                      <Icon className="shrink-0 text-brand" aria-hidden="true" /> {step.title}
                    </h3>
                    <p className="mt-3 text-gray-300 leading-relaxed">{step.text}</p>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </Section>

      <Section
        id="first-90-days"
        eyebrow="Your first 90 days"
        title="What the first three months can look like."
        intro="An illustrative example only. Every business is different, and timelines depend on your scope, plan capacity and approvals."
      >
        <div className="grid md:grid-cols-3 gap-5">
          {journey.map((phase, i) => (
            <Reveal key={phase.period} delay={i * 0.08}>
              <div className="h-full rounded-3xl border border-white/10 bg-surface p-7">
                <p className="text-xs font-semibold uppercase tracking-wider text-aqua">{phase.period}</p>
                <h3 className="mt-2 font-display text-2xl font-semibold">{phase.title}</h3>
                <ul className="mt-5 space-y-3">
                  {phase.items.map((item) => (
                    <li key={item} className="flex gap-2.5 text-gray-300">
                      <Check size={16} className="mt-1 shrink-0 text-brand" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section id="rules" eyebrow="Working rules" title="How every task is handled." width="max-w-5xl">
        <ul className="space-y-4">
          {workingRules.map((rule) => (
            <li key={rule} className="flex gap-3 rounded-2xl border border-white/10 bg-surface p-5 text-lg text-gray-200">
              <Check className="mt-1 shrink-0 text-brand" aria-hidden="true" />
              <span>{rule}</span>
            </li>
          ))}
        </ul>
      </Section>

      <ReviewCta location="how_it_works_cta" />
    </>
  );
}
