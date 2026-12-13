import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import PageHero from "../components/ui/PageHero";
import Section from "../components/ui/Section";
import Reveal from "../components/ui/Reveal";
import ReviewCta from "../components/cta/ReviewCta";
import { Price, PriceDisclosure } from "../components/currency/Price";
import { getService, serviceCategories, tierList } from "../data/globalServices";
import { useTierOverrides } from "../lib/siteConfig";
import ServiceArt from "../components/art/ServiceArt";

export default function ServicesPage() {
  const overrides = useTierOverrides();
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Build, automate and scale with"
        highlight="one technology partner."
        description="Six service areas, from websites and mobile apps to AI agents, custom software and managed IT, delivered remotely for businesses worldwide."
      />

      <Section id="categories" className="!pt-0">
        <div className="space-y-6">
          {serviceCategories.map((c, i) => {
            const Icon = c.icon;
            const [from] = tierList(c.tiers, overrides);
            return (
              <Reveal key={c.id} delay={(i % 2) * 0.05}>
                <article aria-labelledby={`cat-${c.id}`} className="grid gap-6 rounded-[2rem] border border-white/10 bg-surface p-6 sm:p-8 lg:grid-cols-[1.2fr_1fr]">
                  <div>
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-brand/30 bg-brand/10">
                      <Icon className="h-6 w-6 text-brand" aria-hidden="true" />
                    </span>
                    <h2 id={`cat-${c.id}`} className="mt-4 font-display text-2xl sm:text-3xl font-bold">{c.name}</h2>
                    <p className="mt-3 text-gray-300">
                      Starting from <Price usd={from.basePrice} plus={from.plus} unit={from.unit} className="font-semibold text-white" testId={`services-price-${c.id}`} />
                    </p>
                    <ServiceArt category={c.id} className="mt-6 aspect-[40/26] overflow-hidden rounded-2xl border border-white/10" />
                  </div>
                  <ul className="space-y-3">
                    {c.services.map((slug) => {
                      const s = getService(slug);
                      return (
                        <li key={slug}>
                          <Link to={`/services/${slug}`} className="group flex items-start justify-between gap-4 rounded-2xl border border-white/10 p-4 hover:border-brand/50 transition-colors">
                            <span>
                              <span className="block font-semibold">{s.name}</span>
                              <span className="mt-1 block text-sm text-gray-400">{s.deliverables.slice(0, 3).join(" · ")}</span>
                            </span>
                            <ArrowRight size={18} className="mt-1 shrink-0 text-brand transition-transform group-hover:translate-x-1" aria-hidden="true" />
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </article>
              </Reveal>
            );
          })}
        </div>
        <PriceDisclosure className="mt-6" />
      </Section>

      <ReviewCta location="services_cta" />
    </>
  );
}
