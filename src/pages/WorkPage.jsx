import { Link } from "react-router-dom";
import { ArrowRight, FlaskConical, Info } from "lucide-react";
import PageHero from "../components/ui/PageHero";
import Section from "../components/ui/Section";
import Reveal from "../components/ui/Reveal";
import ProjectCard from "../components/projects/ProjectCard";
import ReviewCta from "../components/cta/ReviewCta";
import { CONCEPT_LABEL, featuredProjects, otherProjects, techDemos } from "../data/siteContent";
import { caseStudies } from "../data/caseStudies";

export default function WorkPage() {
  return (
    <>
      <PageHero
        eyebrow="Work & demos"
        title="Engineering you can"
        highlight="see and try."
        description="Interactive concept demonstrations of the systems we build: AI agents, lead management, booking, CRM, learning platforms and e-commerce."
        video="typing"
        image="teamwork"
      />

      <Section id="labels" width="max-w-5xl" className="!py-0">
        <div className="flex gap-3 rounded-3xl border border-white/10 bg-surface p-6">
          <Info size={20} className="mt-0.5 shrink-0 text-aqua" aria-hidden="true" />
          <p className="text-sm text-gray-300 leading-relaxed">
            Every project below is labelled <strong className="text-white">“{CONCEPT_LABEL}”</strong>: built in-house with simulated data to show our
            engineering approach. They are not client projects and show no client results.
            {caseStudies.length === 0 && " Client case studies will be published here, with permission, as projects are delivered."}
          </p>
        </div>
      </Section>

      {caseStudies.length > 0 && (
        <Section id="case-studies" eyebrow="Client projects" title="Case studies.">
          <ul className="grid md:grid-cols-2 gap-6">
            {caseStudies.map((c) => (
              <li key={c.slug} className="rounded-3xl border border-white/10 bg-surface p-7">
                <span className="text-xs font-semibold uppercase tracking-wider text-brand">Client project · {c.industry}</span>
                <h3 className="mt-2 font-display text-xl font-semibold">{c.title}</h3>
                <p className="mt-2 text-gray-300">{c.summary}</p>
              </li>
            ))}
          </ul>
        </Section>
      )}

      <Section id="demos" eyebrow="Featured" title="Six concept demonstrations.">
        <ul className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredProjects.map((project, i) => (
            <li key={project.slug}>
              <Reveal delay={(i % 3) * 0.06} className="h-full">
                <ProjectCard project={project} location="work" className="h-full" />
              </Reveal>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="more" eyebrow="More experiments" title="Other concept demonstrations.">
        <ul className="grid md:grid-cols-3 gap-6">
          {otherProjects.map((project) => (
            <li key={project.slug}>
              <ProjectCard project={project} location="work_more" className="h-full" />
            </li>
          ))}
        </ul>
      </Section>

      <Section id="lab" eyebrow="Technology lab" title="Smaller experiments you can play with.">
        <ul className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {techDemos.map((d) => (
            <li key={d.key}>
              <Link to="/technology-lab" state={{ scrollTo: d.key }} className="flex h-full flex-col rounded-3xl border border-white/10 bg-surface p-6 hover:border-brand/50 transition-colors">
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

      <ReviewCta title="Want something like this for your business?" location="work_cta" />
    </>
  );
}
