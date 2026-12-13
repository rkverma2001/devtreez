import { Bot, Check, Code2, Globe2, MessagesSquare, Workflow } from "lucide-react";
import PageHero from "../components/ui/PageHero";
import Section from "../components/ui/Section";
import Reveal from "../components/ui/Reveal";
import Photo from "../components/ui/Photo";
import ReviewCta from "../components/cta/ReviewCta";
import { deliveryProcess, deliveryPrinciples, howToWorkWithUs } from "../data/globalContent";
import { founder } from "../data/company";

const beliefs = [
  { icon: Code2, title: "Technology philosophy", text: "Use proven, well-supported technology; build only what off-the-shelf tools can’t do well; keep systems simple enough for your team to own." },
  { icon: Workflow, title: "Our approach to automation", text: "Start with the process, not the tool. Automate the repetitive, measurable steps first, keep people in charge of judgement calls, and monitor what runs." },
  { icon: Bot, title: "Practical AI", text: "AI where it earns its place: classifying, summarising, drafting and answering from your own content, with checks and a human hand-off." },
  { icon: MessagesSquare, title: "Transparent communication", text: "Written scope and prices before work starts, demos at every milestone, and honest advice, including when a simpler option will do." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Devtreez"
        title="A remote-first technology partner for"
        highlight="ambitious businesses."
        description="Devtreez helps ambitious businesses build digital products, automate operations using artificial intelligence and scale through intelligent software solutions. We’re based in New Delhi, India, and work with clients worldwide."
        image="meeting"
        imageAlt="Team meeting around a conference table"
      />

      <Section id="what" eyebrow="What we do" title="Digital products, AI automation and the systems behind them.">
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          <Reveal>
            <div className="space-y-5 text-lg text-gray-300 leading-relaxed">
              <p>
                We design and build websites, e-commerce stores, mobile apps, CRMs and custom business software, and we automate operations with AI
                agents and workflows that connect the tools a business already uses.
              </p>
              <p>
                For international clients, Devtreez Global delivers projects and monthly services priced in US dollars. For Indian SMEs, Devtreez India
                offers managed business-systems subscriptions in INR.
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

      <Section id="beliefs" eyebrow="How we think" title="Principles behind our work.">
        <div className="grid sm:grid-cols-2 gap-5">
          {beliefs.map(({ icon: Icon, title, text }) => (
            <div key={title} className="rounded-3xl border border-white/10 bg-surface p-7">
              <Icon className="text-brand" aria-hidden="true" />
              <h3 className="mt-4 font-display text-xl font-semibold">{title}</h3>
              <p className="mt-3 text-gray-300 leading-relaxed">{text}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section id="method" eyebrow="Development methodology" title="Discover → Plan → Build → Launch → Support.">
        <ol className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {deliveryProcess.map(({ icon: Icon, title, text }) => (
            <li key={title} className="rounded-3xl border border-white/10 bg-surface p-6">
              <Icon className="text-brand" aria-hidden="true" />
              <h3 className="mt-3 font-display text-lg font-semibold">{title}</h3>
              <p className="mt-2 text-sm text-gray-300 leading-relaxed">{text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="remote" eyebrow="Remote-first delivery" title="How international clients work with Devtreez.">
        <div className="grid lg:grid-cols-2 gap-6">
          <div className="rounded-3xl border border-white/10 bg-surface p-7">
            <Globe2 className="text-aqua" aria-hidden="true" />
            <ol className="mt-5 space-y-4">
              {howToWorkWithUs.map((step, i) => (
                <li key={step} className="flex gap-3 text-gray-200">
                  <span aria-hidden="true" className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-brand/50 text-sm font-semibold text-brand">{i + 1}</span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>
          <ul className="space-y-4">
            {deliveryPrinciples.map((p) => (
              <li key={p.title} className="flex gap-3 rounded-2xl border border-white/10 p-5 text-gray-200">
                <Check className="mt-1 shrink-0 text-brand" size={18} aria-hidden="true" />
                <span>
                  <strong className="block text-white">{p.title}</strong>
                  {p.text}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section id="team" eyebrow="Who you’ll work with" title="Founder-led and small by design." width="max-w-5xl">
        <div className="rounded-3xl border border-white/10 bg-surface p-7 sm:p-9">
          {founder.name ? (
            <div className="flex flex-col sm:flex-row gap-6">
              {founder.photo && <img src={founder.photo} alt={`${founder.name}, ${founder.role}`} width="120" height="120" className="h-28 w-28 rounded-2xl object-cover" />}
              <div>
                <p className="font-display text-xl font-semibold">{founder.name}</p>
                <p className="text-sm text-brand">{founder.role}</p>
                <p className="mt-3 text-gray-300 leading-relaxed">{founder.bio}</p>
              </div>
            </div>
          ) : (
            <p className="text-gray-300 leading-relaxed">
              Devtreez is a founder-led company based in New Delhi. You work directly with the people who plan and build your project, with one point of
              contact from first call to launch. For larger projects we bring in trusted specialists and tell you who they are before they start.
            </p>
          )}
        </div>
      </Section>

      <ReviewCta title="See if we’re the right partner for your project." location="about_cta" />
    </>
  );
}
