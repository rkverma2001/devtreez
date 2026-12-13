import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import PageHero from "../components/ui/PageHero";
import Section from "../components/ui/Section";
import Reveal from "../components/ui/Reveal";
import Photo from "../components/ui/Photo";
import ReviewCta from "../components/cta/ReviewCta";
import { industries } from "../data/industries";

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Industries"
        title="Software and automation shaped around"
        highlight="how your industry works."
        description="Common problems we help with across eight industries, and the software, AI and automation that address them."
      />
      <Section id="industries" className="!pt-0">
        <ul className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {industries.map((ind, i) => {
            const Icon = ind.icon;
            return (
              <li key={ind.slug}>
                <Reveal delay={(i % 4) * 0.05} className="h-full">
                  <Link to={`/industries/${ind.slug}`} className="group flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-surface hover:border-brand/50 transition-colors">
                    <div className="relative h-32 overflow-hidden">
                      <Photo name={ind.image} alt="" sizes="(min-width: 1024px) 300px, (min-width: 640px) 50vw, 100vw" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                    </div>
                    <div className="flex flex-1 flex-col p-5">
                      <Icon className="text-brand" aria-hidden="true" />
                      <h2 className="mt-3 font-display text-lg font-semibold">{ind.name}</h2>
                      <p className="mt-2 flex-1 text-sm text-gray-400">{ind.summary}</p>
                      <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand">
                        Explore <ArrowRight size={14} aria-hidden="true" />
                      </span>
                    </div>
                  </Link>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </Section>
      <ReviewCta location="industries_cta" />
    </>
  );
}
