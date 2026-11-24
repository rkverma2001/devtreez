import { useLocation } from "react-router-dom";
import { Check, Clock, Video } from "lucide-react";
import PageHero from "../components/ui/PageHero";
import Section from "../components/ui/Section";
import LeadForm from "../components/forms/LeadForm";
import ContactOptions from "../components/forms/ContactOptions";

const covers = [
  "Your current tools, vendors, logins and who owns what",
  "Where enquiries, follow-ups, documents and deadlines get stuck",
  "Quick wins you can act on, whether or not you work with us",
  "Which plan fits, and anything that would be quoted separately",
];

// There is no live calendar integration yet, so this page collects preferred times
// (a request, POSTed as a lead) and the team confirms a slot by reply. It never shows
// a "confirmed booking" state.
export default function BookReviewPage() {
  const { state } = useLocation();
  return (
    <>
      <PageHero
        eyebrow="Free Business Systems Review"
        title="Book a free"
        highlight="Business Systems Review."
        description="A 30-minute video or phone call about how your business runs today. No cost and no obligation."
      />

      <Section id="request" className="!pt-0">
        <div className="grid lg:grid-cols-[1.7fr_1fr] gap-8">
          <div className="rounded-[2rem] border border-white/10 bg-surface p-5 sm:p-9">
            <h2 className="font-display text-2xl font-semibold">Request a time</h2>
            <p className="mt-2 mb-7 text-sm text-gray-400">
              Tell us when suits you. We’ll confirm a slot by your preferred reply method within one business day.
            </p>
            <LeadForm
              variant="review"
              formId="book_review"
              source="review-request"
              submitLabel="Request my review"
              successEvent="booking_request_submit"
              initial={state?.plan ? { planInterest: state.plan } : undefined}
            />
          </div>

          <aside aria-label="About the review" className="space-y-5">
            <div className="rounded-[2rem] border border-white/10 bg-surface p-7">
              <h2 className="font-display text-xl font-semibold">What we’ll cover</h2>
              <ul className="mt-5 space-y-3">
                {covers.map((c) => (
                  <li key={c} className="flex gap-2.5 text-gray-300">
                    <Check size={16} className="mt-1 shrink-0 text-brand" aria-hidden="true" />
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-6 flex items-center gap-2 text-sm text-gray-400">
                <Clock size={16} aria-hidden="true" /> 30 minutes · <Video size={16} aria-hidden="true" /> video or phone
              </p>
            </div>
            <div className="rounded-[2rem] border border-white/10 bg-surface p-7">
              <h2 className="font-display text-xl font-semibold">Rather call or email?</h2>
              <ContactOptions location="book_review" className="mt-5 flex-col items-start" />
            </div>
          </aside>
        </div>
      </Section>
    </>
  );
}
