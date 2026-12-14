import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import PageHero from "../components/ui/PageHero";
import Section from "../components/ui/Section";
import Accordion from "../components/ui/Accordion";
import TierCard from "../components/pricing/TierCard";
import { PriceDisclosure } from "../components/currency/Price";
import { getService, tierList } from "../data/globalServices";
import { getGuide, guides } from "../data/guides";
import { useTierOverrides } from "../lib/siteConfig";
import { track } from "../lib/analytics";
import NotFoundPage from "./NotFoundPage";

export default function GuidePage() {
  const { slug } = useParams();
  const guide = getGuide(slug);
  const overrides = useTierOverrides();

  useEffect(() => {
    if (guide) track("guide_view", { guide: guide.slug });
  }, [guide]);

  if (!guide) return <NotFoundPage />;
  const service = getService(guide.service);
  const tiers = tierList(guide.tiers, overrides);
  const others = guides.filter((g) => g.slug !== guide.slug);

  return (
    <>
      <PageHero eyebrow={guide.eyebrow} title={guide.title} description={guide.intro} />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="text-sm text-gray-400">
          <Link to="/guides" className="inline-flex min-h-11 items-center gap-2 hover:text-white">
            <ArrowLeft size={16} aria-hidden="true" /> All guides
          </Link>
        </nav>
        <div className="mt-4 rounded-3xl border border-brand/40 bg-surface p-6 sm:p-8">
          <h2 className="text-brand text-xs font-semibold uppercase tracking-[0.2em]">The short answer</h2>
          <p className="mt-3 text-lg text-gray-200 leading-relaxed">{guide.answer}</p>
        </div>
      </div>

      {guide.sections.map((s, i) => (
        <Section key={s.heading} id={`part-${i + 1}`} title={s.heading} intro={s.intro} width="max-w-4xl" className="!py-10 lg:!py-14">
          <ul className="space-y-3">
            {s.bullets.map((b) => (
              <li key={b} className="flex gap-3 text-gray-300 leading-relaxed">
                <Check size={18} className="mt-1 shrink-0 text-brand" aria-hidden="true" />
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </Section>
      ))}

      <Section id="prices" eyebrow="Our starting prices" title="What this costs with Devtreez.">
        <ul className={`grid gap-5 ${tiers.length >= 3 ? "sm:grid-cols-2 lg:grid-cols-3" : "sm:grid-cols-2 max-w-4xl"}`}>
          {tiers.map((t, i) => (
            <li key={t.id}>
              <TierCard tier={t} serviceSlug={guide.service} featured={tiers.length > 1 && i === 1} />
            </li>
          ))}
        </ul>
        <PriceDisclosure className="mt-5" />
      </Section>

      <Section id="faq" eyebrow="FAQ" title="Common questions." width="max-w-4xl">
        <Accordion items={guide.faqs.map((f) => ({ id: f.q, title: f.q, content: f.a }))} />
      </Section>

      <Section id="next" width="max-w-4xl" className="!pt-0">
        <div className="rounded-[2rem] border border-white/10 bg-surface p-7 sm:p-9">
          <h2 className="font-display text-2xl font-semibold">Want a number for your project?</h2>
          <p className="mt-3 text-gray-300">
            Book a free 20–30 minute consultation. We’ll look at your process, suggest the simplest option that works (including off-the-shelf tools) and follow up with a written quote if it makes sense.
          </p>
          <div className="mt-6 flex flex-col sm:flex-row gap-3">
            <Link
              to="/book-consultation"
              onClick={() => track("book_consultation_click", { location: `guide_${guide.slug}` })}
              className="min-h-12 inline-flex items-center justify-center gap-2 rounded-full bg-brand px-7 font-semibold text-on-brand hover:bg-volt"
            >
              Book a Free Consultation <ArrowRight size={18} aria-hidden="true" />
            </Link>
            {service && (
              <Link to={`/services/${service.slug}`} className="min-h-12 inline-flex items-center justify-center rounded-full border border-white/25 px-7 font-semibold hover:border-brand/60 hover:text-brand">
                About {service.name}
              </Link>
            )}
          </div>
          {others.length > 0 && (
            <div className="mt-8 border-t border-white/10 pt-6">
              <h3 className="text-sm font-semibold text-gray-400">More guides</h3>
              <ul className="mt-2">
                {others.map((g) => (
                  <li key={g.slug}>
                    <Link to={`/guides/${g.slug}`} className="inline-flex min-h-11 items-center text-brand hover:underline">
                      {g.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </Section>
    </>
  );
}
