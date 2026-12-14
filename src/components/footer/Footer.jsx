import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import { Link } from "react-router-dom";
import { contactInfo, INDIA_CTA, PRIMARY_CTA } from "../../data/siteContent";
import { services } from "../../data/globalServices";
import { GA_ID, openConsentSettings, track } from "../../lib/analytics";
import SocialIcons from "./SocialIcons";

const groups = [
  { title: "Services", links: [...services.map((sv) => [`/services/${sv.slug}`, sv.name]), ["/pricing", "Pricing"]] },
  {
    title: "Company",
    links: [
      ["/about", "About"],
      ["/industries", "Industries"],
      ["/work", "Work & demos"],
      ["/guides", "Buyer guides"],
      ["/technology-lab", "Technology lab"],
      ["/contact", "Contact"],
      [PRIMARY_CTA.to, "Book a free consultation"],
    ],
  },
  {
    title: "Devtreez India",
    links: [
      ["/india", "India home"],
      ["/india/plans", "India plans (INR)"],
      ["/solutions", "Solutions for Indian SMEs"],
      ["/how-it-works", "How it works"],
      [INDIA_CTA.to, "Free Business Systems Review"],
    ],
  },
];

const Footer = () => {
  return (
    <footer className="relative bg-surface text-slate-300 border-t border-white/10 pt-16 sm:pt-20">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="relative isolate mb-14 flex flex-col gap-5 overflow-hidden rounded-[2rem] border border-white/10 p-6 sm:p-8 md:flex-row md:items-center md:justify-between">
          <div aria-hidden="true" className="pointer-events-none absolute -z-10 -left-20 -top-24 h-64 w-96 rounded-full bg-brand/25 blur-3xl" />
          <div aria-hidden="true" className="pointer-events-none absolute -z-10 -right-16 -bottom-24 h-60 w-80 rounded-full bg-aqua/20 blur-3xl" />
          <div>
            <p className="font-display text-2xl font-bold text-white">Have a project in mind?</p>
            <p className="mt-1 text-slate-300">Tell us about it and we’ll reply within one business day.</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3">
            <Link
              to={PRIMARY_CTA.to}
              onClick={() => track("book_consultation_click", { location: "footer" })}
              className="min-h-12 inline-flex items-center justify-center gap-2 rounded-full bg-brand px-6 font-semibold text-on-brand hover:bg-volt"
            >
              {PRIMARY_CTA.label} <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <Link to="/contact" className="min-h-12 inline-flex items-center justify-center rounded-full border border-white/20 px-6 font-semibold text-white hover:border-brand/60 hover:text-brand">
              Contact us
            </Link>
          </div>
        </div>
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <p className="font-display text-2xl font-bold text-white">
              dev<span className="text-brand">treez</span>
            </p>
            <p className="mt-4 text-sm text-slate-300 leading-relaxed">
              Build Smarter. Automate Faster. Scale Without Limits. A remote-first technology partner based in India, serving businesses worldwide.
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
            <SocialIcons className="mt-4" />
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
          <p>© {new Date().getFullYear()} Devtreez. All rights reserved. Prices are indicative and exclude taxes and third-party charges.</p>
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
    </footer>
  );
};

export default Footer;
