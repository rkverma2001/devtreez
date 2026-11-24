import { Mail, MessageCircle, Phone } from "lucide-react";
import { contactInfo } from "../../data/siteContent";
import { track } from "../../lib/analytics";

/** Direct contact links (no personal data in any URL). Click events are tracked without content. */
export default function ContactOptions({ location = "page", className = "" }) {
  return (
    <ul className={`flex flex-wrap gap-3 ${className}`}>
      <li>
        <a
          href={contactInfo.phoneHref}
          onClick={() => track("phone_click", { location })}
          className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-sm hover:border-brand/60 hover:text-brand transition-colors"
        >
          <Phone size={16} aria-hidden="true" /> {contactInfo.phone}
        </a>
      </li>
      <li>
        <a
          href={contactInfo.emailHref}
          onClick={() => track("email_click", { location })}
          className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-sm hover:border-brand/60 hover:text-brand transition-colors"
        >
          <Mail size={16} aria-hidden="true" /> {contactInfo.email}
        </a>
      </li>
      {contactInfo.whatsappEnabled && (
        <li>
          <a
            href={contactInfo.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => track("whatsapp_click", { location })}
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-sm hover:border-brand/60 hover:text-brand transition-colors"
          >
            <MessageCircle size={16} aria-hidden="true" /> WhatsApp us
          </a>
        </li>
      )}
    </ul>
  );
}
