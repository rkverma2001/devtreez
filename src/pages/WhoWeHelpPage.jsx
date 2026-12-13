import { Link } from "react-router-dom";
import { ArrowRight, Check, CircleAlert } from "lucide-react";
import PageHero from "../components/ui/PageHero";
import Section from "../components/ui/Section";
import Reveal from "../components/ui/Reveal";
import Photo from "../components/ui/Photo";
import ReviewCta from "../components/cta/ReviewCta";
import { segments } from "../data/segments";
import { getSolution } from "../data/solutions";

export default function WhoWeHelpPage() {
  return (
    <>
      <PageHero
        eyebrow="Who we help"
        title="Built for founders and growing SMEs,"
        highlight="in India and worldwide."
        description="Businesses that have outgrown spreadsheets, scattered vendors and chat-only follow-ups, but don’t need a full in-house IT and operations team. We work remotely across time zones, from New Delhi."
      />

      <Section id="segments">
        <div className="space-y-8">
          {segments.map((seg, i) => {
            const Icon = seg.icon;
            return (
              <Reveal key={seg.id}>
                <article id={seg.id} aria-labelledby={`${seg.id}-title`} className="scroll-mt-28 overflow-hidden rounded-[2rem] border border-white/10 bg-surface lg:grid lg:grid-cols-[2fr_3fr]">
                  <div className={`relative h-48 lg:h-auto ${i % 2 ? "lg:order-2" : ""}`}>
                    <Photo name={seg.image} alt={seg.imageAlt} sizes="(min-width: 1024px) 40vw, 100vw" className="absolute inset-0 h-full w-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-surface/90 to-transparent lg:bg-gradient-to-r light:from-surface/20" />
                  </div>
                  <div className="p-6 sm:p-9">
                    <h2 id={`${seg.id}-title`} className="flex items-center gap-3 font-display text-2xl sm:text-3xl font-bold">
                      <Icon className="shrink-0 text-brand" aria-hidden="true" /> {seg.name}
                    </h2>
                    <div className="mt-6 grid sm:grid-cols-2 gap-6">
                      <div>
                        <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-400">Common challenges</h3>
                        <ul className="mt-3 space-y-2.5">
                          {seg.challenges.map((c) => (
                            <li key={c} className="flex gap-2.5 text-gray-300">
                              <CircleAlert size={16} className="mt-1 shrink-0 text-volt" aria-hidden="true" />
                              <span>{c}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-400">What we set up</h3>
                        <ul className="mt-3 space-y-2.5">
                          {seg.weSetUp.map((c) => (
                            <li key={c} className="flex gap-2.5 text-gray-200">
                              <Check size={16} className="mt-1 shrink-0 text-brand" aria-hidden="true" />
                              <span>{c}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                    <div className="mt-7 flex flex-wrap gap-2">
                      {seg.solutions.map(getSolution).filter(Boolean).map((s) => (
                        <Link
                          key={s.slug}
                          to={`/solutions/${s.slug}`}
                          className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-white/15 px-4 text-sm text-gray-200 hover:border-brand/60 hover:text-brand transition-colors"
                        >
                          {s.shortName} <ArrowRight size={14} aria-hidden="true" />
                        </Link>
                      ))}
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </Section>

      <ReviewCta market="india" title="Recognise your business here?" location="who_we_help_cta" />
    </>
  );
}
