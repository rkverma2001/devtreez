import { Check, Handshake, KeyRound, ListChecks, ShieldCheck } from "lucide-react";
import PageHero from "../components/ui/PageHero";
import Section from "../components/ui/Section";
import Reveal from "../components/ui/Reveal";
import Photo from "../components/ui/Photo";
import ReviewCta from "../components/cta/ReviewCta";
import { RegulatedNotice } from "../components/pricing/ScopeSections";
import { partnerStandard, workingRules } from "../data/siteContent";

const principles = [
  {
    icon: ListChecks,
    title: "Clear scope",
    text: "You know what your plan covers, what it doesn’t, and what anything extra costs before work starts.",
  },
  {
    icon: Handshake,
    title: "One accountable team",
    text: "One roadmap and one service desk across IT, CRM, digital, software, AI and business-setup coordination.",
  },
  {
    icon: KeyRound,
    title: "Your accounts, your data",
    text: "Domains, workspaces and business systems stay in your business’s name. We work through the access you grant.",
  },
  {
    icon: ShieldCheck,
    title: "Practical, careful AI",
    text: "Automation that assists your team, with a named person reviewing it, and never autonomous legal, financial, medical or employment decisions.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Devtreez"
        title="A technical partner built for the everyday complexity of"
        highlight="growing a business."
        description="Devtreez is a technology company based in New Delhi. We set up, run and improve the business systems growing SMEs in India and worldwide depend on, and keep the moving parts connected."
        image="meeting"
        imageAlt="Team meeting around a conference table"
      />

      <Section id="why" eyebrow="Why we exist" title="Growing businesses shouldn’t need ten vendors to run.">
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          <Reveal>
            <div className="space-y-5 text-lg text-gray-300 leading-relaxed">
              <p>
                As a business grows, its systems pile up: email and devices from one vendor, a website from another, a CRM someone set up
                once, spreadsheets for everything else, and a separate set of people for registrations and deadlines. Nobody owns the
                whole picture, so the owner does.
              </p>
              <p>
                We bring those moving parts under one roadmap and one accountable team, using engineering experience across software,
                cloud, data and AI. Where a task needs a regulated professional, we coordinate with them rather than pretend to be one.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] border border-white/10">
              <Photo name="collab" alt="Two colleagues reviewing work on a laptop" className="h-full w-full object-cover" />
            </div>
          </Reveal>
        </div>
      </Section>

      <Section id="principles" eyebrow="How we work" title="The principles behind every plan.">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {principles.map(({ icon: Icon, title, text }, i) => (
            <Reveal key={title} delay={i * 0.06}>
              <div className="h-full rounded-3xl border border-white/10 bg-surface p-7">
                <Icon className="text-brand" aria-hidden="true" />
                <h3 className="mt-4 font-display text-xl font-semibold">{title}</h3>
                <p className="mt-3 text-gray-300 leading-relaxed">{text}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <ul className="mt-8 space-y-3">
          {workingRules.map((rule) => (
            <li key={rule} className="flex gap-3 text-gray-200">
              <Check className="mt-1 shrink-0 text-brand" size={18} aria-hidden="true" />
              <span>{rule}</span>
            </li>
          ))}
        </ul>
      </Section>

      <Section
        id="partner-standard"
        eyebrow="Partner-working standard"
        title="How we work with independent professionals."
        intro="Some work needs a licensed professional, such as a chartered accountant, company secretary or lawyer. This is the standard we hold ourselves to when that happens."
        width="max-w-5xl"
      >
        <ul className="space-y-4">
          {partnerStandard.map((item) => (
            <li key={item} className="flex gap-3 rounded-2xl border border-white/10 bg-surface p-5 text-gray-200">
              <Check className="mt-1 shrink-0 text-brand" size={18} aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        <RegulatedNotice className="mt-6" />
      </Section>

      <ReviewCta title="See if we’re the right partner." location="about_cta" />
    </>
  );
}
