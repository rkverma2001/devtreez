import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Check, X } from "lucide-react";
import HeroSection from "../components/hero/HeroSection";
import Section from "../components/ui/Section";
import Reveal from "../components/ui/Reveal";
import Accordion from "../components/ui/Accordion";
import BillingToggle from "../components/pricing/BillingToggle";
import PlanCards from "../components/pricing/PlanCards";
import { AiAllowance, RegulatedNotice, StartsSeparately } from "../components/pricing/ScopeSections";
import ProjectCard from "../components/projects/ProjectCard";
import LeadForm from "../components/forms/LeadForm";
import ContactOptions from "../components/forms/ContactOptions";
import { solutions } from "../data/solutions";
import { segments } from "../data/segments";
import { homeFaqs } from "../data/plans";
import { homeProblem, projects, rhythm } from "../data/siteContent";

function MoreLink({ to, children }) {
  return (
    <Link to={to} className="mt-8 inline-flex min-h-11 items-center gap-2 font-semibold text-brand hover:text-volt transition-colors">
      {children} <ArrowRight size={16} aria-hidden="true" />
    </Link>
  );
}

export default function HomePage() {
  const [billing, setBilling] = useState("monthly");

  return (
    <>
      {/* 1. Hero */}
      <HeroSection />

      {/* 2. Problem / solution */}
      <Section id="problem" eyebrow="The problem" title="Growing businesses run on too many disconnected parts.">
        <div className="grid md:grid-cols-2 gap-5">
          <Reveal>
            <div className="h-full rounded-3xl border border-white/10 bg-surface p-7">
              <h3 className="font-display text-xl font-semibold text-gray-200">Today</h3>
              <ul className="mt-5 space-y-3">
                {homeProblem.before.map((item) => (
                  <li key={item} className="flex gap-3 text-lg text-gray-300">
                    <X size={20} className="mt-1 shrink-0 text-red-400" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="h-full rounded-3xl border border-brand/40 bg-brand/[0.07] p-7">
              <h3 className="font-display text-xl font-semibold">With Devtreez</h3>
              <ul className="mt-5 space-y-3">
                {homeProblem.after.map((item) => (
                  <li key={item} className="flex gap-3 text-lg text-gray-100">
                    <Check size={20} className="mt-1 shrink-0 text-brand" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* 3. Six outcome cards */}
      <Section id="solutions" eyebrow="Solutions" title="Six areas. One plan. One accountable team.">
        <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {solutions.map((s, i) => {
            const Icon = s.icon;
            return (
              <li key={s.slug}>
                <Reveal delay={(i % 3) * 0.06} className="h-full">
                  <Link
                    to={`/solutions/${s.slug}`}
                    className="group flex h-full flex-col rounded-3xl border border-white/10 bg-surface p-7 transition-colors hover:border-brand/50"
                  >
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-brand/30 bg-brand/10">
                      <Icon className="h-6 w-6 text-brand" aria-hidden="true" />
                    </span>
                    <h3 className="mt-5 font-display text-xl font-semibold">{s.name}</h3>
                    <p className="mt-3 flex-1 text-gray-300 leading-relaxed">{s.outcome}</p>
                    <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand">
                      Learn more <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
                      <span className="sr-only">about {s.name}</span>
                    </span>
                  </Link>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </Section>

      {/* 4. How it works */}
      <Section id="how-it-works" eyebrow="How it works" title="Assess → Prioritise → Set up / coordinate → Manage → Review.">
        <ol className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {rhythm.map((step, i) => {
            const Icon = step.icon;
            return (
              <li key={step.title}>
                <Reveal delay={i * 0.06} className="h-full">
                  <div className="h-full rounded-3xl border border-white/10 bg-surface p-6">
                    <span className="text-xs font-semibold tabular-nums text-aqua">Step {i + 1}</span>
                    <Icon className="mt-3 text-brand" aria-hidden="true" />
                    <h3 className="mt-3 font-display text-lg font-semibold">{step.title}</h3>
                    <p className="mt-2 text-sm text-gray-300 leading-relaxed">{step.text}</p>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ol>
        <MoreLink to="/how-it-works">See how it works</MoreLink>
      </Section>

      {/* 5. Price preview */}
      <Section id="pricing" eyebrow="Plans & pricing" title="Simple monthly plans. Choose a plan after a free review.">
        <div className="mb-10">
          <BillingToggle billing={billing} onChange={setBilling} location="home" />
        </div>
        <PlanCards billing={billing} location="home" compact />
        <div className="text-center">
          <MoreLink to="/pricing">Compare plans in detail</MoreLink>
        </div>
      </Section>

      {/* 6. AI in every plan */}
      <Section id="ai" eyebrow="AI in every plan" title="Practical AI automation, with a person in control.">
        <AiAllowance showExamples={false} />
      </Section>

      {/* 7. What starts separately */}
      <Section id="separately" eyebrow="What starts separately" title="No surprises about what’s included.">
        <StartsSeparately />
        <RegulatedNotice className="mt-6" />
      </Section>

      {/* 8. Engineering credibility */}
      <Section
        id="work"
        eyebrow="Engineering credibility"
        title="Engineering you can try for yourself."
        intro="Interactive concept demos built in-house with simulated data. They show how we approach AI, data and software; they are not client projects."
      >
        <ul className="grid md:grid-cols-3 gap-6">
          {projects.slice(0, 3).map((p, i) => (
            <li key={p.slug}>
              <ProjectCard project={p} index={i} location="home" className="h-full" />
            </li>
          ))}
        </ul>
        <MoreLink to="/work">See all work &amp; demos</MoreLink>
      </Section>

      {/* 9. Who we help */}
      <Section id="who-we-help" eyebrow="Who we help" title="Built for founders and growing SMEs.">
        <ul className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {segments.map((seg) => {
            const Icon = seg.icon;
            return (
              <li key={seg.id}>
                <Link
                  to="/who-we-help"
                  state={{ scrollTo: seg.id }}
                  className="flex h-full min-h-11 flex-col gap-3 rounded-3xl border border-white/10 bg-surface p-6 hover:border-brand/50 transition-colors"
                >
                  <Icon className="text-brand" aria-hidden="true" />
                  <span className="font-display text-lg font-semibold">{seg.name}</span>
                  <span className="text-sm text-gray-400">{seg.challenges[0]}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </Section>

      {/* 10. FAQ */}
      <Section id="faq" eyebrow="FAQ" title="Common questions." width="max-w-4xl">
        <Accordion items={homeFaqs.map((f) => ({ id: f.q, title: f.q, content: f.a }))} />
      </Section>

      {/* 11. Final lead form */}
      <Section
        id="get-started"
        eyebrow="Get started"
        title="Get a free Business Systems Review."
        intro="Tell us a little about your business. We’ll reply within one business day to arrange a 30-minute review."
        width="max-w-5xl"
      >
        <div className="rounded-[2rem] border border-white/10 bg-surface p-5 sm:p-9">
          <LeadForm variant="compact" formId="home" source="home" submitLabel="Request my free review" />
        </div>
        <div className="mt-6">
          <p className="text-sm text-gray-400">Prefer to talk?</p>
          <ContactOptions location="home_form" className="mt-3" />
        </div>
      </Section>
    </>
  );
}
