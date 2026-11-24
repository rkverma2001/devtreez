import { Link } from "react-router-dom";
import { ArrowRight, FlaskConical, Info } from "lucide-react";
import PageHero from "../components/ui/PageHero";
import Section from "../components/ui/Section";
import Reveal from "../components/ui/Reveal";
import ProjectCard from "../components/projects/ProjectCard";
import ReviewCta from "../components/cta/ReviewCta";
import { projects, techDemos } from "../data/siteContent";

const LABELS = [
  ["Client work", "A project delivered for a client, shown with their permission."],
  ["Internal prototype", "A working tool we built and use or tested internally."],
  ["Interactive concept demo", "Built in-house with simulated data to show an engineering approach. Not client work."],
];

export default function WorkPage() {
  return (
    <>
      <PageHero
        eyebrow="Work & demos"
        title="Engineering you can"
        highlight="see and try."
        description="Interactive demos of the systems behind our plans: AI workflows, dashboards, commerce and automation. Each is labelled so you know exactly what it is."
        video="typing"
        image="teamwork"
      />

      <Section id="labels" width="max-w-5xl" className="!py-0">
        <div className="rounded-3xl border border-white/10 bg-surface p-6 sm:p-7">
          <h2 className="flex items-center gap-2 font-display text-lg font-semibold">
            <Info size={18} className="text-aqua" aria-hidden="true" /> How we label our work
          </h2>
          <dl className="mt-4 grid sm:grid-cols-3 gap-4 text-sm">
            {LABELS.map(([term, text]) => (
              <div key={term}>
                <dt className="font-semibold text-gray-100">{term}</dt>
                <dd className="mt-1 text-gray-400">{text}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 text-sm text-gray-400">Everything currently shown on this page is an interactive concept demo.</p>
        </div>
      </Section>

      <Section id="demos" eyebrow="Demos" title="Product and AI demos.">
        <ul className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <li key={project.slug}>
              <Reveal delay={(i % 3) * 0.08} className="h-full">
                <ProjectCard project={project} index={i} location="work" className="h-full" />
              </Reveal>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="lab" eyebrow="Technology lab" title="Smaller experiments you can play with.">
        <ul className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {techDemos.map((d) => (
            <li key={d.key}>
              <Link
                to="/technology-lab"
                state={{ scrollTo: d.key }}
                className="flex h-full flex-col rounded-3xl border border-white/10 bg-surface p-6 hover:border-brand/50 transition-colors"
              >
                <d.icon className="text-brand" aria-hidden="true" />
                <span className="mt-4 font-display text-lg font-semibold">{d.title}</span>
                <span className="mt-2 flex-1 text-sm text-gray-400">{d.description}</span>
              </Link>
            </li>
          ))}
        </ul>
        <Link to="/technology-lab" className="mt-8 inline-flex min-h-11 items-center gap-2 font-semibold text-brand">
          <FlaskConical size={18} aria-hidden="true" /> Open the technology lab <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </Section>

      <ReviewCta location="work_cta" />
    </>
  );
}
