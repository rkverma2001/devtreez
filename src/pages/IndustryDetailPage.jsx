import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, Check, CircleAlert, Info, Sparkles, TrendingUp } from "lucide-react";
import PageHero from "../components/ui/PageHero";
import Section from "../components/ui/Section";
import ReviewCta from "../components/cta/ReviewCta";
import { getIndustry, industries } from "../data/industries";
import { getService } from "../data/globalServices";
import { track } from "../lib/analytics";
import NotFoundPage from "./NotFoundPage";
import { midSentence } from "../lib/text";

function List({ items, icon: Icon, tone }) {
  return (
    <ul className="space-y-3">
      {items.map((x) => (
        <li key={x} className="flex gap-3 text-gray-200 leading-relaxed">
          <Icon size={18} className={`mt-1 shrink-0 ${tone}`} aria-hidden="true" />
          <span>{x}</span>
        </li>
      ))}
    </ul>
  );
}

export default function IndustryDetailPage() {
  const { slug } = useParams();
  const industry = getIndustry(slug);

  useEffect(() => {
    if (industry) track("industry_view", { industry: industry.slug });
  }, [industry]);

  if (!industry) return <NotFoundPage />;
  const others = industries.filter((i) => i.slug !== industry.slug).slice(0, 4);

  return (
    <>
      <PageHero eyebrow={`Industry · ${industry.name}`} title={industry.name} description={industry.summary} image={industry.image} imageAlt={industry.imageAlt} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link to="/industries" className="inline-flex min-h-11 items-center gap-2 text-sm text-gray-300 hover:text-white">
          <ArrowLeft size={16} aria-hidden="true" /> All industries
        </Link>
      </div>

      <Section id="problems" eyebrow="Common problems" title="What slows teams down.">
        <div className="rounded-3xl border border-white/10 bg-surface p-7">
          <List items={industry.problems} icon={CircleAlert} tone="text-volt" />
        </div>
      </Section>

      <Section id="solutions" eyebrow="What we build" title="Software and automation that help.">
        <div className="grid lg:grid-cols-2 gap-6">
          <div className="rounded-3xl border border-white/10 bg-surface p-7">
            <h3 className="flex items-center gap-2 font-display text-xl font-semibold">
              <Check size={20} className="text-brand" aria-hidden="true" /> Relevant software solutions
            </h3>
            <div className="mt-5">
              <List items={industry.solutions} icon={Check} tone="text-brand" />
            </div>
          </div>
          <div className="rounded-3xl border border-white/10 bg-surface p-7">
            <h3 className="flex items-center gap-2 font-display text-xl font-semibold">
              <Sparkles size={20} className="text-aqua" aria-hidden="true" /> Automation opportunities
            </h3>
            <div className="mt-5">
              <List items={industry.automation} icon={Sparkles} tone="text-aqua" />
            </div>
          </div>
        </div>
      </Section>

      <Section id="benefits" eyebrow="Potential benefits" title="What could change.">
        <div className="rounded-3xl border border-white/10 bg-surface p-7">
          <List items={industry.benefits} icon={TrendingUp} tone="text-brand" />
          <p className="mt-5 text-sm text-gray-400">Benefits depend on your processes, data and adoption; we don’t promise specific results.</p>
          {industry.note && (
            <p className="mt-4 flex gap-2 rounded-2xl border border-white/10 p-4 text-sm text-gray-300">
              <Info size={16} className="mt-0.5 shrink-0 text-aqua" aria-hidden="true" /> {industry.note}
            </p>
          )}
        </div>
      </Section>

      <Section id="services" eyebrow="Recommended services" title="Where to start.">
        <ul className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {industry.services.map(getService).filter(Boolean).map((s) => {
            const Icon = s.icon;
            return (
              <li key={s.slug}>
                <Link to={`/services/${s.slug}`} className="flex h-full min-h-11 flex-col gap-3 rounded-2xl border border-white/10 p-5 hover:border-brand/50 transition-colors">
                  <Icon size={20} className="text-brand" aria-hidden="true" />
                  <span className="font-semibold">{s.name}</span>
                  <span className="inline-flex items-center gap-1 text-sm text-brand">Learn more <ArrowRight size={13} aria-hidden="true" /></span>
                </Link>
              </li>
            );
          })}
        </ul>
      </Section>

      <Section id="more" eyebrow="Other industries" title="Explore more industries.">
        <ul className="flex flex-wrap gap-2">
          {others.map((i) => (
            <li key={i.slug}>
              <Link to={`/industries/${i.slug}`} className="inline-flex min-h-11 items-center rounded-full border border-white/15 px-4 text-sm hover:border-brand/60 hover:text-brand">
                {i.name}
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <ReviewCta title={`Talk to us about ${midSentence(industry.name)} software.`} location={`industry_${industry.slug}`} />
    </>
  );
}
