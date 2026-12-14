import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import PageHero from "../components/ui/PageHero";
import Section from "../components/ui/Section";
import { guides } from "../data/guides";

export default function GuidesPage() {
  return (
    <>
      <PageHero
        eyebrow="Buyer guides"
        title="Straight answers on"
        highlight="cost and choices."
        description="Plain-language guides to what custom software and AI automation cost, what drives the price, and when an off-the-shelf tool is the better buy."
      />
      <Section id="guides" className="!pt-0">
        <ul className="grid md:grid-cols-2 gap-5">
          {guides.map((g) => (
            <li key={g.slug}>
              <Link to={`/guides/${g.slug}`} className="flex h-full flex-col rounded-3xl border border-white/10 bg-surface p-7 hover:border-brand/50 transition-colors">
                <span className="text-xs font-semibold uppercase tracking-wider text-aqua">{g.eyebrow}</span>
                <h2 className="mt-2 font-display text-xl font-semibold">{g.title}</h2>
                <p className="mt-3 flex-1 text-sm text-gray-300">{g.intro}</p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-brand">
                  Read the guide <ArrowRight size={16} aria-hidden="true" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
