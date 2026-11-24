import { Mail, MapPin, Phone } from "lucide-react";
import { Link } from "react-router-dom";
import { contactInfo, PRIMARY_CTA } from "../../data/siteContent";
import { solutions } from "../../data/solutions";
import { GA_ID, openConsentSettings, track } from "../../lib/analytics";

const groups = [
  { title: "Solutions", links: [...solutions.map((s) => [`/solutions/${s.slug}`, s.name]), ["/pricing", "Plans & pricing"]] },
  {
    title: "Company",
    links: [
      ["/about", "About"],
      ["/how-it-works", "How it works"],
      ["/who-we-help", "Who we help"],
      ["/careers", "Careers"],
      ["/contact", "Contact"],
    ],
  },
  {
    title: "Resources",
    links: [
      ["/work", "Work & demos"],
      ["/technology-lab", "Technology lab"],
      [PRIMARY_CTA.to, "Book a free review"],
    ],
  },
];

const Footer = () => {
  return (
    <footer className="relative bg-surface text-slate-300 border-t border-white/10 rounded-t-[2.5rem] pt-16 sm:pt-20 overflow-hidden">
      <div aria-hidden="true" className="absolute -top-40 left-1/2 -translate-x-1/2 w-[700px] h-[300px] bg-brand/10 blur-[140px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <p className="font-display text-2xl font-bold text-white">
              dev<span className="text-brand">treez</span>
            </p>
            <p className="mt-4 text-sm text-slate-300 leading-relaxed">
              One partner to set up, run and grow the business systems of growing Indian SMEs.
            </p>
            <address className="not-italic mt-5 space-y-1 text-sm">
              <a href={contactInfo.phoneHref} onClick={() => track("phone_click", { location: "footer" })} className="flex min-h-11 items-center gap-2.5 hover:text-brand transition-colors">
                <Phone size={15} className="text-brand" aria-hidden="true" /> {contactInfo.phone}
              </a>
              <a href={contactInfo.emailHref} onClick={() => track("email_click", { location: "footer" })} className="flex min-h-11 items-center gap-2.5 hover:text-brand transition-colors">
                <Mail size={15} className="text-brand" aria-hidden="true" /> {contactInfo.email}
              </a>
              <p className="flex min-h-11 items-center gap-2.5">
                <MapPin size={15} className="text-brand" aria-hidden="true" /> {contactInfo.address}
              </p>
            </address>
          </div>

          {groups.map((g) => (
            <nav key={g.title} aria-label={g.title}>
              <h2 className="text-white font-semibold mb-3">{g.title}</h2>
              <ul className="text-sm">
                {g.links.map(([to, label]) => (
                  <li key={to}>
                    <Link to={to} className="flex min-h-11 items-center py-1 hover:text-brand transition-colors">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="border-t border-white/10 mt-12" />

        <div className="py-6 flex flex-col md:flex-row gap-3 justify-between md:items-center text-sm text-slate-400">
          <p>© {new Date().getFullYear()} Devtreez. All rights reserved. Prices exclude GST and third-party charges.</p>
          <nav aria-label="Legal">
            <ul className="flex flex-wrap gap-x-6">
              {[
                ["/privacy", "Privacy"],
                ["/terms", "Terms"],
                ["/cookies", "Cookies"],
              ].map(([to, label]) => (
                <li key={to}>
                  <Link to={to} className="inline-flex min-h-11 items-center hover:text-brand">
                    {label}
                  </Link>
                </li>
              ))}
              {GA_ID && (
                <li>
                  <button type="button" onClick={openConsentSettings} className="inline-flex min-h-11 items-center hover:text-brand cursor-pointer">
                    Cookie settings
                  </button>
                </li>
              )}
            </ul>
          </nav>
        </div>
      </div>

      <p aria-hidden="true" className="relative font-display font-bold text-outline text-center leading-none select-none text-[22vw] -mb-[4vw]">
        devtreez
      </p>
    </footer>
  );
};

export default Footer;
