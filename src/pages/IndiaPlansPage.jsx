import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Clock, ListChecks, ShieldCheck } from "lucide-react";
import PageHero from "../components/ui/PageHero";
import Section from "../components/ui/Section";
import Reveal from "../components/ui/Reveal";
import Accordion from "../components/ui/Accordion";
import BillingToggle from "../components/pricing/BillingToggle";
import PlanCards from "../components/pricing/PlanCards";
import PlanComparison from "../components/pricing/PlanComparison";
import { AiAllowance, RegulatedNotice, StartsSeparately } from "../components/pricing/ScopeSections";
import ReviewCta from "../components/cta/ReviewCta";
import { planFaqs, sharedHoursExplained } from "../data/plans";
import { INDIA_CTA } from "../data/siteContent";
import { track } from "../lib/analytics";

const hourIcons = [Clock, ListChecks, ShieldCheck];

/** Devtreez India subscription plans (INR). */
export default function IndiaPlansPage() {
  const [billing, setBilling] = useState("monthly");

  useEffect(() => {
    track("view_pricing", { location: "india_plans", market: "india" });
  }, []);

  return (
    <>
      <PageHero
        eyebrow="Devtreez India · Plans"
        title="One monthly plan for the systems"
        highlight="your business runs on."
        description="Every plan covers all six areas. Plans differ by capacity: shared hours, covered users, response target, recurring outputs and AI allowance. Choose a plan after a free review."
      >
        <div className="flex flex-col sm:flex-row justify-center gap-3">
          <Link
            to={INDIA_CTA.to}
            onClick={() => track("book_review_click", { location: "pricing_hero" })}
            className="min-h-12 inline-flex items-center justify-center gap-2 rounded-full bg-brand px-7 py-3.5 font-semibold text-on-brand hover:bg-volt transition-colors"
          >
            {INDIA_CTA.label} <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </PageHero>

      <section id="plans" aria-labelledby="plans-heading" className="scroll-mt-28 pb-16 lg:pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 id="plans-heading" className="sr-only">Plans</h2>
          <div className="mb-10">
            <BillingToggle billing={billing} onChange={setBilling} location="pricing" />
          </div>
          <PlanCards billing={billing} location="pricing" />
        </div>
      </section>

      <Section id="compare" eyebrow="Compare plans" title="What changes between plans is capacity, not scope.">
        <PlanComparison billing={billing} />
      </Section>

      <Section id="shared-hours" eyebrow="Shared hours" title="How your plan’s shared hours work.">
        <div className="grid md:grid-cols-3 gap-5">
          {sharedHoursExplained.map((item, i) => {
            const Icon = hourIcons[i % hourIcons.length];
            return (
              <Reveal key={item.title} delay={i * 0.08}>
                <div className="h-full rounded-3xl border border-white/10 bg-surface p-7">
                  <Icon className="text-brand" aria-hidden="true" />
                  <h3 className="mt-4 font-display text-xl font-semibold">{item.title}</h3>
                  <p className="mt-3 text-gray-300 leading-relaxed">{item.text}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Section>

      <Section id="ai" eyebrow="AI in every plan" title="Practical AI automation, with a person in control.">
        <AiAllowance />
      </Section>

      <Section id="separately" eyebrow="What starts separately" title="Clear about what’s included, and what isn’t.">
        <StartsSeparately />
        <RegulatedNotice className="mt-6" />
      </Section>

      <Section id="faq" eyebrow="FAQ" title="Questions about plans and billing." width="max-w-4xl">
        <Accordion items={planFaqs.map((f) => ({ id: f.q, title: f.q, content: f.a }))} />
      </Section>

      <ReviewCta market="india" title="Choose a plan after a free review." location="india_plans_cta" />
    </>
  );
}
