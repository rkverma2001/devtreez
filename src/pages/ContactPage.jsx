import { Clock, MapPin } from "lucide-react";
import { useLocation } from "react-router-dom";
import PageHero from "../components/ui/PageHero";
import Section from "../components/ui/Section";
import LeadForm from "../components/forms/LeadForm";
import ContactOptions from "../components/forms/ContactOptions";
import { contactInfo } from "../data/siteContent";

export default function ContactPage() {
  const { state } = useLocation();
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Tell us what is getting in the way of"
        highlight="growth."
        description="Share a little about your business and we’ll reply within one business day with next steps for a free Business Systems Review."
      />

      <Section id="enquiry" className="!pt-0">
        <div className="grid lg:grid-cols-[1.7fr_1fr] gap-8">
          <div className="rounded-[2rem] border border-white/10 bg-surface p-5 sm:p-9">
            <h2 className="font-display text-2xl font-semibold">Your enquiry</h2>
            <p className="mt-2 mb-7 text-sm text-gray-400">Fields marked optional can be left blank.</p>
            <LeadForm variant="full" formId="contact" source="contact" initial={state?.plan ? { planInterest: state.plan } : undefined} />
          </div>

          <aside aria-label="Other ways to reach us" className="space-y-5">
            <div className="rounded-[2rem] border border-white/10 bg-surface p-7">
              <h2 className="font-display text-xl font-semibold">Prefer to talk?</h2>
              <ContactOptions location="contact_sidebar" className="mt-5 flex-col items-start" />
            </div>
            <div className="rounded-[2rem] border border-white/10 bg-surface p-7 space-y-4 text-gray-300">
              <p className="flex items-start gap-3">
                <MapPin size={18} className="mt-0.5 shrink-0 text-brand" aria-hidden="true" /> {contactInfo.address}
              </p>
              <p className="flex items-start gap-3">
                <Clock size={18} className="mt-0.5 shrink-0 text-brand" aria-hidden="true" /> Monday to Friday, 10:00–18:00 IST. We reply within one business day.
              </p>
            </div>
          </aside>
        </div>
      </Section>
    </>
  );
}
