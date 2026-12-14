import { useEffect, useState } from "react";
import { CalendarCheck, Check, Clock, Video } from "lucide-react";
import PageHero from "../components/ui/PageHero";
import Section from "../components/ui/Section";
import LeadForm from "../components/forms/LeadForm";
import ContactOptions from "../components/forms/ContactOptions";
import { integrations } from "../data/company";
import { track } from "../lib/analytics";

const covers = [
  "Your goals, users and what success looks like",
  "Options and a suggested approach, including simpler ones",
  "For automation: the 2–3 workflows most worth automating first",
  "Realistic cost ranges and timelines",
  "Next steps: a written proposal if it makes sense",
];

/** Calendly's inline widget, loaded only when the visitor asks for it (it sets third-party cookies). */
function CalendlyEmbed({ url }) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (!show) return;
    const onMessage = (e) => {
      if (e.origin !== "https://calendly.com" || typeof e.data?.event !== "string") return;
      if (e.data.event === "calendly.event_scheduled") track("consultation_booked", { location: "book_consultation" });
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [show]);

  if (!show) {
    return (
      <div className="rounded-[2rem] border border-white/10 bg-surface p-7 text-center">
        <CalendarCheck className="mx-auto h-10 w-10 text-brand" aria-hidden="true" />
        <p className="mt-4 text-gray-300">Pick a time from our live calendar. Times are shown in your own time zone.</p>
        <button
          type="button"
          onClick={() => {
            setShow(true);
            track("book_consultation_click", { location: "calendly_load" });
          }}
          className="mt-6 min-h-12 rounded-full bg-brand px-7 font-semibold text-on-brand hover:bg-volt cursor-pointer"
        >
          Show available times
        </button>
        <p className="mt-3 text-xs text-gray-400">Loads the Calendly booking calendar, which uses its own cookies.</p>
      </div>
    );
  }
  const src = `${url}${url.includes("?") ? "&" : "?"}embed_type=Inline&hide_gdpr_banner=1&embed_domain=${encodeURIComponent(window.location.hostname)}`;
  return (
    <iframe
      title="Book a free consultation (Calendly)"
      src={src}
      className="h-[720px] w-full rounded-[2rem] border border-white/10 bg-white"
      loading="lazy"
    />
  );
}

export default function BookConsultationPage() {
  const calendly = integrations.calendlyUrl;
  return (
    <>
      <PageHero
        eyebrow="Free consultation"
        title="Book a free"
        highlight="consultation."
        description="A 20–30 minute introductory video call about your project. No cost, no obligation."
      />

      <Section id="book" className="!pt-0">
        <div className="grid lg:grid-cols-[1.7fr_1fr] gap-8">
          <div>
            {calendly ? (
              <CalendlyEmbed url={calendly} />
            ) : (
              <div className="rounded-[2rem] border border-white/10 bg-surface p-5 sm:p-9">
                <h2 className="font-display text-2xl font-semibold">Request a time</h2>
                <p className="mt-2 mb-7 text-sm text-gray-400">
                  Tell us when suits you, in your own time zone. We’ll confirm a slot by email within one business day.
                </p>
                <LeadForm variant="consultation" formId="book_consultation" source="consultation" submitLabel="Request my consultation" successEvent="booking_request_submit" />
              </div>
            )}
          </div>

          <aside aria-label="About the consultation" className="space-y-5">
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
                <Clock size={16} aria-hidden="true" /> 20–30 minutes · <Video size={16} aria-hidden="true" /> video call
              </p>
            </div>
            <div className="rounded-[2rem] border border-white/10 bg-surface p-7">
              <h2 className="font-display text-xl font-semibold">Rather email or call?</h2>
              <ContactOptions location="book_consultation" className="mt-5 flex-col items-start" />
            </div>
          </aside>
        </div>
      </Section>
    </>
  );
}
