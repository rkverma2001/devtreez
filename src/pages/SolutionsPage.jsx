import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import PageHero from "../components/ui/PageHero";
import Section from "../components/ui/Section";
import Reveal from "../components/ui/Reveal";
import Photo from "../components/ui/Photo";
import ReviewCta from "../components/cta/ReviewCta";
import { SharedScopeStatement } from "../components/pricing/PlanCards";
import { solutions } from "../data/solutions";

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        eyebrow="Solutions"
        title="Six connected areas,"
        highlight="one accountable team."
        description="Every plan can draw on all six. You choose the priorities each month and we keep the moving parts connected."
      />

      <Section id="pillars">
        <SharedScopeStatement className="mb-10" />
        <ul className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
          {solutions.map((s, i) => {
            const Icon = s.icon;
            return (
              <li key={s.slug} className="h-full">
                <Reveal delay={(i % 3) * 0.08} className="h-full">
                  <Link
                    to={`/solutions/${s.slug}`}
                    className="group flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-surface transition-colors hover:border-brand/50"
                  >
                    <div className="relative h-40 overflow-hidden">
                      <Photo name={s.image} alt="" sizes="(min-width: 1280px) 400px, (min-width: 768px) 50vw, 100vw" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                      <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/40 to-transparent light:from-surface/40 light:via-transparent" />
                      <span className="absolute bottom-4 left-6 flex h-12 w-12 items-center justify-center rounded-2xl border border-white/20 bg-ink/70 backdrop-blur-md">
                        <Icon className="h-6 w-6 text-brand" aria-hidden="true" />
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col p-6 sm:p-7">
                      <h2 className="font-display text-2xl font-semibold">{s.name}</h2>
                      <p className="mt-3 flex-1 text-gray-300 leading-relaxed">{s.outcome}</p>
                      <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand">
                        Explore {s.shortName.toLowerCase()} <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" aria-hidden="true" />
                      </span>
                    </div>
                  </Link>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </Section>

      <ReviewCta market="india" location="india_solutions_cta" />
    </>
  );
}
