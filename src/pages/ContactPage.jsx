import { Link, useLocation } from "react-router-dom";
import { ArrowRight, CalendarDays, Clock, MapPin } from "lucide-react";
import PageHero from "../components/ui/PageHero";
import Section from "../components/ui/Section";
import LeadForm from "../components/forms/LeadForm";
import ContactOptions from "../components/forms/ContactOptions";
import { contactInfo, INDIA_CTA } from "../data/siteContent";
import { getService } from "../data/globalServices";

export default function ContactPage() {
  const { state } = useLocation();
  const service = state?.service ? getService(state.service)?.name : undefined;
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Tell us about"
        highlight="your project."
        description="Share what you want to build or automate. We reply within one business day, from New Delhi, to businesses worldwide."
      />

      <Section id="enquiry" className="!pt-0">
        <div className="grid lg:grid-cols-[1.7fr_1fr] gap-8">
          <div className="rounded-[2rem] border border-white/10 bg-surface p-5 sm:p-9">
            <h2 className="font-display text-2xl font-semibold">Project enquiry</h2>
            <p className="mt-2 mb-7 text-sm text-gray-400">Fields marked optional can be left blank.</p>
            <LeadForm variant="project" formId="contact" source="contact" submitLabel="Send project details" initial={service ? { service } : undefined} />
          </div>

          <aside aria-label="Other ways to reach us" className="space-y-5">
            <div className="rounded-[2rem] border border-white/10 bg-surface p-7">
              <h2 className="flex items-center gap-2 font-display text-xl font-semibold">
                <CalendarDays size={20} className="text-brand" aria-hidden="true" /> Prefer a call?
              </h2>
              <p className="mt-2 text-sm text-gray-300">Book a free 20–30 minute consultation at a time that suits your time zone.</p>
              <Link to="/book-consultation" className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-full bg-brand px-5 font-semibold text-on-brand hover:bg-volt">
                Book a Free Consultation <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
            <div className="rounded-[2rem] border border-white/10 bg-surface p-7">
              <h2 className="font-display text-xl font-semibold">Contact us directly</h2>
              <ContactOptions location="contact_sidebar" className="mt-5 flex-col items-start" />
            </div>
            <div className="rounded-[2rem] border border-white/10 bg-surface p-7 space-y-4 text-gray-300">
              <p className="flex items-start gap-3">
                <MapPin size={18} className="mt-0.5 shrink-0 text-brand" aria-hidden="true" /> {contactInfo.address} · remote-first, serving clients worldwide
              </p>
              <p className="flex items-start gap-3">
                <Clock size={18} className="mt-0.5 shrink-0 text-brand" aria-hidden="true" /> Monday to Friday, 10:00–18:00 IST. Calls arranged across time zones.
              </p>
            </div>
            <p className="rounded-[2rem] border border-white/10 p-7 text-sm text-gray-300">
              Business in India looking for a monthly plan?{" "}
              <Link to={INDIA_CTA.to} className="font-semibold text-brand underline underline-offset-2">Request a free Business Systems Review</Link>.
            </p>
          </aside>
        </div>
      </Section>
    </>
  );
}
