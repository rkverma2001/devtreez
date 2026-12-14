import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, BookOpen, Check, CircleAlert, Cpu, ShieldCheck } from "lucide-react";
import PageHero from "../components/ui/PageHero";
import Section from "../components/ui/Section";
import Reveal from "../components/ui/Reveal";
import Accordion from "../components/ui/Accordion";
import ReviewCta from "../components/cta/ReviewCta";
import TierCard from "../components/pricing/TierCard";
import { PriceDisclosure } from "../components/currency/Price";
import { getCategory, getService, tierList } from "../data/globalServices";
import { projects } from "../data/siteContent";
import { workingTerms } from "../data/globalContent";
import { guidesForService } from "../data/guides";
import { useTierOverrides } from "../lib/siteConfig";
import ServiceArt from "../components/art/ServiceArt";
import { track } from "../lib/analytics";
import NotFoundPage from "./NotFoundPage";
import { midSentence } from "../lib/text";

export default function ServiceDetailPage() {
  const { slug } = useParams();
  const service = getService(slug);
  const overrides = useTierOverrides();

  useEffect(() => {
    if (service) track("service_view", { service: service.slug });
  }, [service]);

  if (!service) return <NotFoundPage />;
  const category = getCategory(service.category);
  const tiers = tierList(service.tiers, overrides);
  const demos = projects.filter((p) => p.service === service.slug);
  const serviceGuides = guidesForService(service.slug);

  return (
    <>
      <PageHero eyebrow={category.name} title={service.h1} description={service.intro}>
        <div className="flex flex-col sm:flex-row justify-center gap-3">
          <Link
            to="/contact"
            state={{ service: service.slug }}
            onClick={() => track("quote_request_click", { service: service.slug, location: "service_hero" })}
            className="min-h-12 inline-flex items-center justify-center gap-2 rounded-full bg-brand px-7 font-semibold text-on-brand hover:bg-volt"
          >
            Discuss Your Project <ArrowRight size={18} aria-hidden="true" />
          </Link>
          <Link
            to="/book-consultation"
            onClick={() => track("book_consultation_click", { location: "service_hero", service: service.slug })}
            className="min-h-12 inline-flex items-center justify-center rounded-full border border-white/25 px-7 font-semibold hover:border-brand/60 hover:text-brand"
          >
            Book a Free Consultation
          </Link>
        </div>
      </PageHero>

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 -mt-4 mb-6">
        <div className="absolute inset-x-16 -bottom-6 top-10 rounded-full bg-brand/20 blur-3xl" aria-hidden="true" />
        <ServiceArt category={category.id} className="relative aspect-[40/26] sm:aspect-[40/22] overflow-hidden rounded-[2rem] border border-white/10 shadow-2xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="text-sm text-gray-400">
          <Link to="/services" className="inline-flex min-h-11 items-center gap-2 hover:text-white">
            <ArrowLeft size={16} aria-hidden="true" /> All services
          </Link>
        </nav>
      </div>

      <Section id="problems" eyebrow="Sound familiar?" title={`Problems ${midSentence(service.name)} solves.`}>
        <ul className="grid sm:grid-cols-2 gap-4">
          {service.problems.map((p) => (
            <li key={p} className="flex gap-3 rounded-2xl border border-white/10 bg-surface p-5 text-gray-200">
              <CircleAlert size={18} className="mt-0.5 shrink-0 text-volt" aria-hidden="true" />
              <span>{p}</span>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="deliverables" eyebrow="What we deliver" title="What’s included in our work.">
        <div className="grid lg:grid-cols-[1.5fr_1fr] gap-6">
          <ul className="grid sm:grid-cols-2 gap-3">
            {service.deliverables.map((d) => (
              <li key={d} className="flex gap-3 rounded-2xl border border-white/10 p-4 text-gray-200">
                <Check size={18} className="mt-0.5 shrink-0 text-brand" aria-hidden="true" />
                <span>{d}</span>
              </li>
            ))}
          </ul>
          <div className="rounded-3xl border border-white/10 bg-surface p-6">
            <h3 className="flex items-center gap-2 font-display text-lg font-semibold">
              <Cpu size={18} className="text-aqua" aria-hidden="true" /> Technology we use
            </h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {service.tech.map((t) => (
                <li key={t} className="rounded-full border border-white/10 px-3 py-1.5 text-sm text-gray-300">{t}</li>
              ))}
            </ul>
            <p className="mt-4 text-xs text-gray-400">Tool names are used to describe the technology; no partnership is implied.</p>
          </div>
        </div>
      </Section>

      <Section id="pricing" eyebrow="Pricing" title="Indicative starting prices.">
        <ul className={`grid gap-5 ${tiers.length >= 3 ? "sm:grid-cols-2 lg:grid-cols-3" : tiers.length === 2 ? "sm:grid-cols-2 max-w-4xl" : "max-w-md"}`}>
          {tiers.map((t, i) => (
            <li key={t.id}>
              <TierCard tier={t} serviceSlug={service.slug} featured={tiers.length > 1 && i === 1} />
            </li>
          ))}
        </ul>
        <PriceDisclosure className="mt-5" />
        <div className="mt-6 rounded-3xl border border-white/10 bg-surface p-6">
          <h3 className="font-display text-lg font-semibold">Not included (billed separately or by the provider)</h3>
          <ul className="mt-3 grid sm:grid-cols-2 gap-2 text-sm text-gray-300">
            {service.exclusions.map((x) => (
              <li key={x} className="flex gap-2">
                <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-volt" />
                <span>{x}</span>
              </li>
            ))}
          </ul>
        </div>
        {serviceGuides.length > 0 && (
          <ul className="mt-4 space-y-2">
            {serviceGuides.map((g) => (
              <li key={g.slug}>
                <Link
                  to={`/guides/${g.slug}`}
                  onClick={() => track("guide_open", { guide: g.slug, location: service.slug })}
                  className="inline-flex min-h-11 items-center gap-2 text-brand hover:underline"
                >
                  <BookOpen size={18} aria-hidden="true" /> Guide: {g.title}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </Section>

      <Section id="terms" eyebrow="How we work with you" title="Clear terms before you commit.">
        <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {workingTerms.map((t) => (
            <li key={t.title} className="rounded-2xl border border-white/10 bg-surface p-5">
              <h3 className="flex items-center gap-2 font-semibold">
                <ShieldCheck size={18} className="shrink-0 text-brand" aria-hidden="true" /> {t.title}
              </h3>
              <p className="mt-2 text-sm text-gray-300">{t.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      {demos.length > 0 && (
        <Section id="demos" eyebrow="See it working" title="Related concept demonstrations.">
          <ul className="grid md:grid-cols-2 gap-5">
            {demos.map((p) => (
              <li key={p.slug}>
                <Link
                  to={`/projects/${p.slug}`}
                  onClick={() => track("work_demo_open", { demo: p.slug, location: service.slug })}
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

      <Section id="faq" eyebrow="FAQ" title={`Questions about ${midSentence(service.name)}.`} width="max-w-4xl">
        <Accordion items={service.faqs.map((f) => ({ id: f.q, title: f.q, content: f.a }))} />
      </Section>

      <Section id="related" eyebrow="Related services" title="Often combined with.">
        <ul className="grid sm:grid-cols-3 gap-4">
          {service.related.map(getService).filter(Boolean).map((r) => {
            const Icon = r.icon;
            return (
              <li key={r.slug}>
                <Link to={`/services/${r.slug}`} className="flex h-full min-h-11 flex-col gap-3 rounded-2xl border border-white/10 p-5 hover:border-brand/50 transition-colors">
                  <Icon size={20} className="text-brand" aria-hidden="true" />
                  <span className="font-semibold">{r.name}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </Section>

      <ReviewCta location={`service_${service.slug}`} />
    </>
  );
}
