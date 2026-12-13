import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, Check, CircleAlert, Layers, Repeat, Sparkles } from "lucide-react";
import PageHero from "../components/ui/PageHero";
import Section from "../components/ui/Section";
import Reveal from "../components/ui/Reveal";
import Accordion from "../components/ui/Accordion";
import ReviewCta from "../components/cta/ReviewCta";
import { SharedScopeStatement } from "../components/pricing/PlanCards";
import { RegulatedNotice } from "../components/pricing/ScopeSections";
import { getSolution, solutions } from "../data/solutions";
import { projects } from "../data/siteContent";
import { track } from "../lib/analytics";
import NotFoundPage from "./NotFoundPage";
import { midSentence } from "../lib/text";

function List({ items, icon: Icon = Check, tone = "text-brand" }) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item} className="flex gap-3 text-gray-200 leading-relaxed">
          <Icon size={18} className={`mt-1 shrink-0 ${tone}`} aria-hidden="true" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export default function SolutionDetailPage() {
  const { slug } = useParams();
  const solution = getSolution(slug);

  useEffect(() => {
    if (solution) track("solution_view", { solution: solution.slug });
  }, [solution]);

  if (!solution) return <NotFoundPage />;

  const others = solutions.filter((s) => s.slug !== solution.slug);
  const demos = (solution.demoLinks ?? []).map((d) => projects.find((p) => p.slug === d)).filter(Boolean);
  const isCompliance = solution.slug === "business-launch-compliance-coordination";

  return (
    <>
      <PageHero eyebrow={solution.name} title={solution.h1} description={solution.intro} image={solution.image} imageAlt={solution.imageAlt} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link to="/solutions" className="inline-flex min-h-11 items-center gap-2 text-sm text-gray-300 hover:text-white">
          <ArrowLeft size={16} aria-hidden="true" /> All solutions
        </Link>
      </div>

      <Section id="problem" eyebrow="The problem" title="What we usually see." width="max-w-5xl">
        <Reveal>
          <p className="text-xl text-gray-200 leading-relaxed">{solution.problem}</p>
        </Reveal>
      </Section>

      <Section id="outcomes" eyebrow="Outcomes" title="What changes for your business.">
        <div className="grid lg:grid-cols-2 gap-6">
          <div className="rounded-3xl border border-brand/30 bg-brand/[0.06] p-7">
            <h3 className="flex items-center gap-2 font-display text-xl font-semibold">
              <Sparkles size={20} className="text-brand" aria-hidden="true" /> Outcomes
            </h3>
            <div className="mt-5">
              <List items={solution.outcomes} />
            </div>
          </div>
          <div className="rounded-3xl border border-white/10 bg-surface p-7">
            <h3 className="flex items-center gap-2 font-display text-xl font-semibold">
              <Repeat size={20} className="text-aqua" aria-hidden="true" /> What we handle on a recurring basis
            </h3>
            <div className="mt-5">
              <List items={solution.recurring} tone="text-aqua" />
            </div>
          </div>
        </div>
      </Section>

      {solution.underTheHood && (
        <Section id="under-the-hood" eyebrow="Under the hood" title="The engineering behind practical AI.">
          <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-5">
            {solution.underTheHood.map((u) => (
              <div key={u.title} className="rounded-3xl border border-white/10 bg-surface p-6">
                <h3 className="font-display text-lg font-semibold">{u.title}</h3>
                <p className="mt-3 text-sm text-gray-300 leading-relaxed">{u.text}</p>
              </div>
            ))}
          </div>
        </Section>
      )}

      <Section id="examples" eyebrow="Examples" title="What this looks like in practice.">
        <ul className="grid md:grid-cols-3 gap-5">
          {solution.examples.map((e) => (
            <li key={e} className="rounded-3xl border border-white/10 bg-surface p-6 text-gray-200 leading-relaxed">
              {e}
            </li>
          ))}
        </ul>
      </Section>

      {solution.projectWork && (
        <Section id="projects" eyebrow="Quoted as projects" title="Builds we scope and quote separately.">
          <div className="rounded-3xl border border-white/10 bg-surface p-7">
            <List items={solution.projectWork} icon={Layers} tone="text-volt" />
          </div>
        </Section>
      )}

      <Section id="boundaries" eyebrow="Boundaries" title="What this does not include.">
        <div className="rounded-3xl border border-white/10 bg-surface p-7">
          <List items={solution.boundaries} icon={CircleAlert} tone="text-volt" />
        </div>
        {isCompliance && <RegulatedNotice className="mt-6" />}
      </Section>

      <Section id="plans" eyebrow="In your plan" title="How it fits your plan.">
        <SharedScopeStatement />
        <p className="mt-6 text-gray-300 leading-relaxed">{solution.planNote}</p>
        <Link to="/pricing" className="mt-6 inline-flex min-h-11 items-center gap-2 font-semibold text-brand">
          See plans &amp; pricing <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </Section>

      {demos.length > 0 && (
        <Section id="demos" eyebrow="Engineering credibility" title="Try a related demo.">
          <ul className="grid md:grid-cols-2 gap-5">
            {demos.map((p) => (
              <li key={p.slug}>
                <Link
                  to={`/projects/${p.slug}`}
                  onClick={() => track("work_demo_open", { demo: p.slug, location: solution.slug })}
                  className="block h-full rounded-3xl border border-white/10 bg-surface p-6 hover:border-brand/50 transition-colors"
                >
                  <span className="text-xs font-semibold uppercase tracking-wider text-aqua">{p.label}</span>
                  <h3 className="mt-2 font-display text-xl font-semibold">{p.title}</h3>
                  <p className="mt-2 text-sm text-gray-300">{p.description}</p>
                </Link>
              </li>
            ))}
          </ul>
        </Section>
      )}

      <Section id="faq" eyebrow="FAQ" title={`Questions about ${midSentence(solution.shortName)}.`} width="max-w-4xl">
        <Accordion items={solution.faqs.map((f) => ({ id: f.q, title: f.q, content: f.a }))} />
      </Section>

      <Section id="related" eyebrow="Related" title="The other five areas.">
        <ul className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {others.map((s) => {
            const Icon = s.icon;
            return (
              <li key={s.slug}>
                <Link to={`/solutions/${s.slug}`} className="flex h-full min-h-11 flex-col gap-3 rounded-2xl border border-white/10 p-5 hover:border-brand/50 transition-colors">
                  <Icon size={20} className="text-brand" aria-hidden="true" />
                  <span className="font-semibold">{s.name}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </Section>

      <ReviewCta market="india" location={`solution_${solution.slug}`} />
    </>
  );
}
