import { Mail } from "lucide-react";
import PageHero from "../components/ui/PageHero";
import { contactInfo } from "../data/siteContent";
import { track } from "../lib/analytics";

// Not in the primary navigation and marked noindex (see seo/meta.js) until genuine roles are published.
export default function CareersPage() {
  return (
    <PageHero
      eyebrow="Careers"
      title="Working at"
      highlight="Devtreez"
      description="We don’t have open roles listed right now. If you build or run business systems and would like to hear when we’re hiring, email us a short note and a link to your work."
    >
      <a
        href={contactInfo.emailHref}
        onClick={() => track("email_click", { location: "careers" })}
        className="inline-flex min-h-12 items-center gap-2 rounded-full bg-brand px-7 py-3.5 font-semibold text-on-brand hover:bg-volt transition-colors"
      >
        <Mail size={18} aria-hidden="true" /> {contactInfo.email}
      </a>
    </PageHero>
  );
}
