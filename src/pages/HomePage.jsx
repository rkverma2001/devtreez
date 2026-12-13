import { Link } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import HeroSection from "../components/hero/HeroSection";
import Section from "../components/ui/Section";
import Reveal from "../components/ui/Reveal";
import Accordion from "../components/ui/Accordion";
import ProjectCard from "../components/projects/ProjectCard";
import LeadForm from "../components/forms/LeadForm";
import ContactOptions from "../components/forms/ContactOptions";
import { Price, PriceDisclosure } from "../components/currency/Price";
import { getService, serviceCategories, tierList } from "../data/globalServices";
import { industries } from "../data/industries";
import { deliveryPrinciples, deliveryProcess, globalFaqs } from "../data/globalContent";
import { featuredProjects } from "../data/siteContent";
import { useTierOverrides } from "../lib/siteConfig";
import ServiceArt from "../components/art/ServiceArt";
import AgentFlow from "../components/art/AgentFlow";
import Photo from "../components/ui/Photo";

function MoreLink({ to, children }) {
  return (
    <Link to={to} className="mt-8 inline-flex min-h-11 items-center gap-2 font-semibold text-brand hover:text-volt transition-colors">
      {children} <ArrowRight size={16} aria-hidden="true" />
    </Link>
  );
}

const AI_POINTS = [
  "AI customer support and voice agents grounded in your own content",
  "Lead qualification, email triage and document processing",
  "Workflow automation across the tools you already use",
  "A person stays in control: logs, reviews and hand-offs built in",
];

export default function HomePage() {
  const overrides = useTierOverrides();
  return (
    <>
      <HeroSection />

      {/* Services */}
      <Section
        id="services"
        eyebrow="What we do"
        title="Technology services for ambitious businesses."
        intro="Digital products, AI-powered automation, custom software and the systems that hold them together, delivered by one remote-first team."
      >
        <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {serviceCategories.map((c, i) => {
            const Icon = c.icon;
            const [from] = tierList(c.tiers, overrides);
            return (
              <li key={c.id}>
                <Reveal delay={(i % 3) * 0.06} className="h-full">
                  <div className="group flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-surface transition-colors hover:border-brand/40">
                    <ServiceArt category={c.id} className="aspect-[40/26] border-b border-white/10 transition-transform duration-700 group-hover:scale-[1.03]" />
                    <div className="flex flex-1 flex-col p-7">
                    <span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-brand">
                      <Icon className="h-4 w-4" aria-hidden="true" /> {String(i + 1).padStart(2, "0")}
                    </span>
                    <h3 className="mt-3 font-display text-xl font-semibold">{c.name}</h3>
                    <ul className="mt-3 flex-1 space-y-1.5">
                      {c.services.map((slug) => (
                        <li key={slug}>
                          <Link to={`/services/${slug}`} className="inline-flex min-h-9 items-center gap-1.5 text-gray-300 hover:text-brand">
                            {getService(slug).name} <ArrowRight size={13} aria-hidden="true" />
                          </Link>
                        </li>
                      ))}
                    </ul>
                    <p className="mt-5 text-sm text-gray-400">
                      From <Price usd={from.basePrice} plus={from.plus} unit={from.unit} className="font-semibold text-gray-100" />
                    </p>
                    </div>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ul>
        <MoreLink to="/services">Explore all services</MoreLink>
      </Section>

      {/* AI automation */}
      <Section id="ai" eyebrow="AI-powered automation" title="Automate the work that slows your team down.">
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          <Reveal>
            <ul className="space-y-4">
              {AI_POINTS.map((p) => (
                <li key={p} className="flex gap-3 text-lg text-gray-200">
                  <Check className="mt-1 shrink-0 text-brand" size={20} aria-hidden="true" />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/services/ai-automation" className="min-h-11 inline-flex items-center rounded-full bg-brand px-6 font-semibold text-on-brand hover:bg-volt">
                AI automation services
              </Link>
              <Link to="/services/ai-agent-development" className="min-h-11 inline-flex items-center rounded-full border border-white/20 px-6 font-semibold hover:border-brand/60 hover:text-brand">
                AI agent development
              </Link>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <AgentFlow className="mb-5 overflow-hidden rounded-[28px] shadow-[0_30px_80px_-30px_rgba(34,197,94,0.35)] light:shadow-[0_30px_70px_-35px_rgba(15,23,42,0.25)]" />
            <div className="rounded-3xl border border-white/10 bg-surface p-7">
              <p className="text-sm font-semibold text-gray-200">Implementation and running costs, kept separate</p>
              <p className="mt-3 text-gray-300 leading-relaxed">
                Our price covers designing, building and testing your automation. AI model usage, automation platforms and messaging fees are billed
                by those providers, and we estimate them for you upfront.
              </p>
              <Link to="/work" className="mt-5 inline-flex min-h-11 items-center gap-2 font-semibold text-brand">
                Try the AI concept demos <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* Process */}
      <Section id="process" eyebrow="How we work" title="Discover → Plan → Build → Launch → Support.">
        <ol className="relative grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
          <span aria-hidden="true" className="pointer-events-none absolute left-6 right-6 top-[3.1rem] hidden h-px bg-gradient-to-r from-brand/0 via-brand/60 to-aqua/0 lg:block" />
          {deliveryProcess.map((step, i) => {
            const Icon = step.icon;
            return (
              <li key={step.title}>
                <Reveal delay={i * 0.06} className="h-full">
                  <div className="relative h-full overflow-hidden rounded-3xl border border-white/10 bg-surface p-6">
                    <span aria-hidden="true" className="pointer-events-none absolute -right-2 -top-5 select-none font-display text-[5.5rem] font-extrabold leading-none text-transparent bg-clip-text bg-gradient-to-b from-brand/25 to-transparent">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="relative flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-brand to-aqua text-on-brand shadow-[0_8px_30px_-8px_var(--color-brand)]">
                      <Icon size={20} aria-hidden="true" />
                    </span>
                    <h3 className="relative mt-4 font-display text-lg font-semibold">{step.title}</h3>
                    <p className="mt-2 text-sm text-gray-300 leading-relaxed">{step.text}</p>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </Section>

      {/* Pricing preview */}
      <Section id="pricing" eyebrow="Pricing" title="Clear starting prices. Final quote after a free consultation.">
        <div className="overflow-hidden rounded-3xl border border-white/10">
          <table className="w-full text-left text-sm sm:text-base">
            <caption className="sr-only">Starting prices by service</caption>
            <thead className="bg-white/[0.04] text-gray-400">
              <tr>
                <th scope="col" className="px-5 py-3 font-semibold">Service</th>
                <th scope="col" className="px-5 py-3 font-semibold text-right">Starting from</th>
              </tr>
            </thead>
            <tbody>
              {serviceCategories.map((c) => {
                const [from] = tierList(c.tiers, overrides);
                return (
                  <tr key={c.id} className="border-t border-white/5">
                    <th scope="row" className="px-5 py-4 font-medium text-gray-200">{c.name}</th>
                    <td className="px-5 py-4 text-right font-semibold tabular-nums">
                      <Price usd={from.basePrice} plus={from.plus} unit={from.unit} testId={`home-price-${c.id}`} />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <PriceDisclosure className="mt-4" />
        <MoreLink to="/pricing">See full pricing</MoreLink>
      </Section>

      {/* Industries */}
      <Section id="industries" eyebrow="Industries" title="Solutions shaped around your industry.">
        <ul className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {industries.map((ind) => {
            const Icon = ind.icon;
            return (
              <li key={ind.slug}>
                <Link to={`/industries/${ind.slug}`} className="group flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-surface hover:border-brand/50 transition-colors">
                  <span className="relative block aspect-[4/3] overflow-hidden">
                    <Photo name={ind.image} alt="" sizes="(min-width: 1024px) 300px, (min-width: 640px) 50vw, 100vw" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                    <span className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                    <span className="absolute bottom-3 left-3 flex h-9 w-9 items-center justify-center rounded-xl bg-black/40 backdrop-blur-md ring-1 ring-white/20">
                      <Icon size={18} className="text-[#4ade80]" aria-hidden="true" />
                    </span>
                  </span>
                  <span className="flex flex-1 flex-col gap-2 p-5">
                    <span className="font-display text-lg font-semibold">{ind.name}</span>
                    <span className="text-sm text-gray-400">{ind.summary}</span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </Section>

      {/* Work */}
      <Section
        id="work"
        eyebrow="Work & demos"
        title="See our engineering in action."
        intro="Interactive concept demonstrations built in-house with simulated data. They are not client projects."
      >
        <ul className="grid md:grid-cols-3 gap-6">
          {featuredProjects.slice(0, 3).map((p) => (
            <li key={p.slug}>
              <ProjectCard project={p} location="home" className="h-full" />
            </li>
          ))}
        </ul>
        <MoreLink to="/work">See all six demos</MoreLink>
      </Section>

      {/* India division: light band in the dark theme */}
      <Section id="india" tone="light" eyebrow="Devtreez India" title="Running a business in India? We have monthly plans for that.">
        <div className="grid lg:grid-cols-[1.4fr_1fr] gap-8 items-center">
          <p className="text-lg text-gray-300 leading-relaxed">
            Devtreez India offers managed business-systems subscriptions for Indian SMEs, in INR: business-setup coordination with your CA or CS,
            managed IT and business email, CRM, digital marketing, website care and AI automation, from ₹4,999 a month.
          </p>
          <div className="flex flex-col sm:flex-row lg:flex-col gap-3">
            <Link to="/india" className="min-h-12 inline-flex items-center justify-center gap-2 rounded-full bg-brand px-7 font-semibold text-on-brand hover:bg-volt">
              Visit Devtreez India <ArrowRight size={18} aria-hidden="true" />
            </Link>
            <Link to="/india/plans" className="min-h-12 inline-flex items-center justify-center rounded-full border border-white/20 px-7 font-semibold hover:border-brand/60 hover:text-brand">
              See India plans (INR)
            </Link>
          </div>
        </div>
      </Section>

      {/* Trust & delivery */}
      <Section id="trust" eyebrow="Working with us" title="A remote-first partner you can rely on.">
        <ul className="grid sm:grid-cols-2 gap-5">
          {deliveryPrinciples.map((p) => (
            <li key={p.title} className="rounded-3xl border border-white/10 bg-surface p-7">
              <h3 className="font-display text-lg font-semibold">{p.title}</h3>
              <p className="mt-2 text-gray-300 leading-relaxed">{p.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      {/* FAQ */}
      <Section id="faq" eyebrow="FAQ" title="Common questions." width="max-w-4xl">
        <Accordion items={globalFaqs.map((f) => ({ id: f.q, title: f.q, content: f.a }))} />
      </Section>

      {/* Lead form */}
      <Section
        id="get-started"
        eyebrow="Start a project"
        title="Tell us about your project."
        intro="Share a few details and we’ll reply within one business day, or book a free consultation directly."
        width="max-w-5xl"
      >
        <div className="rounded-[2rem] border border-white/10 bg-surface p-5 sm:p-9">
          <LeadForm variant="project" formId="home" source="home" submitLabel="Send project details" />
        </div>
        <div className="mt-6">
          <p className="text-sm text-gray-400">Prefer to talk?</p>
          <ContactOptions location="home_form" className="mt-3" />
        </div>
      </Section>
    </>
  );
}
