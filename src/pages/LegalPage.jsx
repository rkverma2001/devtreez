import PageHero from "../components/ui/PageHero";
import { aiDefinitions, REGULATED_SERVICES_NOTICE, SHARED_SCOPE_STATEMENT } from "../data/plans";
import { contactInfo } from "../data/siteContent";
import { openConsentSettings } from "../lib/analytics";

// Plain-language starting drafts. They need review by a qualified lawyer before being relied on.
const LEGAL_UPDATED = "24 November 2026";

const content = {
  privacy: {
    title: "Privacy policy",
    sections: [
      [
        "What we collect",
        "When you send an enquiry, request a Business Systems Review or send a question from the chat, we collect the details you enter: your name, work email, optional phone number, company, city, business type, team size, the help you need, current tools, your message, preferred reply method and preferred times. We also record which page you sent it from and, if you arrived from a campaign, the campaign source (UTM tags), landing page and referring website. These travel in the body of the request, never in a web address.",
      ],
      [
        "How we use it",
        "We use your details to reply to your enquiry, prepare for and run your review, and, if you become a client, to deliver the service. We do not sell your personal data and we do not use it for unrelated marketing without your agreement.",
      ],
      [
        "Analytics",
        "If you accept analytics cookies, we use Google Analytics to understand which pages are useful. We never send your name, email, phone number or the contents of any form to analytics. If you decline, analytics is not loaded.",
      ],
      [
        "Sharing",
        "We share data only with providers that help us run the business, or where the law requires it. Enquiries are stored in Google Firebase (Cloud Firestore, United States region) and delivered to our inbox by the email service Web3Forms, which keeps a copy for up to 3 years under its own privacy policy. If you ask us to involve an independent professional, we share only what that work needs and only with your agreement.",
      ],
      [
        "Retention and your rights",
        `We keep enquiry details only as long as needed to respond and follow up, or as long as the law requires. You can ask to access, correct or delete your data, or to stop hearing from us, by emailing ${contactInfo.email}.`,
      ],
    ],
  },
  terms: {
    title: "Terms of service",
    sections: [
      [
        "About these terms",
        "These terms cover use of this website. Managed-service plans are governed by a separate written service agreement, which sets out scope, response targets, notice periods and data handling before you sign.",
      ],
      ["Plan scope", `${SHARED_SCOPE_STATEMENT} Prices are per business entity: in INR for clients in India (excluding GST) and in US dollars for international clients (excluding applicable taxes), and exclude third-party charges.`],
      ["Regulated services", REGULATED_SERVICES_NOTICE],
      ["AI features", `${aiDefinitions.action} ${aiDefinitions.workflow} ${aiDefinitions.exclusions} ${aiDefinitions.limits}`],
      [
        "No surprise billing",
        `Work beyond your plan’s capacity, new builds, licences and third-party costs start only after you approve them in writing. ${aiDefinitions.overage}`,
      ],
      [
        "Website content and demos",
        "Website content is general information and may change. Demos are labelled; interactive concept demos are built in-house with simulated data and are not client projects.",
      ],
      [
        "Intellectual property",
        "The Devtreez name, logo and website content belong to Devtreez unless stated otherwise. Client work is governed by each client’s agreement.",
      ],
    ],
  },
  cookies: {
    title: "Cookie policy",
    sections: [
      ["What cookies are", "Cookies are small files stored by your browser that help websites work or understand how they are used."],
      [
        "Cookies we use",
        "Essential storage remembers your cookie choice and the campaign source of your visit for the current session. Google Analytics cookies (named _ga and _ga_*) are set only if you choose “Accept analytics”.",
      ],
      [
        "Changing your choice",
        "You can change your choice at any time with the button below or the “Cookie settings” link in the footer. You can also delete cookies in your browser settings.",
      ],
    ],
  },
};

export default function LegalPage({ type }) {
  const page = content[type];

  return (
    <>
      <PageHero eyebrow="Legal" title={page.title} description={`Last updated: ${LEGAL_UPDATED}`} />
      <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 pb-28 space-y-10">
        {page.sections.map(([heading, text]) => (
          <section key={heading}>
            <h2 className="font-display text-2xl font-semibold">{heading}</h2>
            <p className="mt-3 text-gray-300 leading-relaxed">{text}</p>
          </section>
        ))}
        {type === "cookies" && (
          <button
            type="button"
            onClick={openConsentSettings}
            className="min-h-11 rounded-full border border-white/20 px-6 font-semibold hover:border-brand/60 hover:text-brand cursor-pointer"
          >
            Change cookie settings
          </button>
        )}
        <p className="text-sm text-gray-400">
          Questions? Email <a className="text-brand underline underline-offset-2" href={contactInfo.emailHref}>{contactInfo.email}</a>.
        </p>
      </article>
    </>
  );
}
