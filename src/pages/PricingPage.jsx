import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Building2 } from "lucide-react";
import PageHero from "../components/ui/PageHero";
import Section from "../components/ui/Section";
import Accordion from "../components/ui/Accordion";
import ReviewCta from "../components/cta/ReviewCta";
import TierCard from "../components/pricing/TierCard";
import CurrencySelector from "../components/currency/CurrencySelector";
import { PriceDisclosure } from "../components/currency/Price";
import { serviceCategories, tierList } from "../data/globalServices";
import { pricingFaqs } from "../data/globalContent";
import { plans as defaultIndiaPlans, planPrice } from "../data/plans";
import { useIndiaPlans, useTierOverrides } from "../lib/siteConfig";
import { track } from "../lib/analytics";

const PROJECT_CATEGORIES = ["web", "ai", "software", "mobile"];
const MONTHLY_TIERS = ["managed-it", "digital-marketing"];
const ENTERPRISE_TIERS = ["enterprise-ai", "custom-business-software"];

export default function PricingPage() {
  const overrides = useTierOverrides();
  const indiaPlans = useIndiaPlans(defaultIndiaPlans);
  const serviceFor = (tierId) => serviceCategories.find((c) => c.tiers.includes(tierId))?.services[0];

  useEffect(() => {
    track("view_pricing", { location: "pricing", market: "global" });
  }, []);

  return (
    <>
      <PageHero
        eyebrow="Pricing"
        title="Transparent starting prices for"
        highlight="every kind of project."
        description="Indicative starting prices in US dollars for international projects, monthly services and enterprise work, plus Devtreez India subscription plans in INR. Final pricing is confirmed in a written quotation."
      >
        <div className="flex flex-col items-center gap-3">
          <CurrencySelector location="pricing_hero" showLabel />
          <p className="text-xs text-gray-400">Converted amounts are approximate and for display only.</p>
        </div>
      </PageHero>

      {/* 1. Global project services */}
      <Section id="global" className="!pt-0" eyebrow="Devtreez Global" title="Project services">
        <div className="space-y-12">
          {serviceCategories
            .filter((c) => PROJECT_CATEGORIES.includes(c.id))
            .map((c) => (
              <div key={c.id}>
                <h3 className="font-display text-2xl font-semibold">{c.name}</h3>
                <ul className={`mt-5 grid gap-5 ${c.tiers.length >= 4 ? "sm:grid-cols-2 xl:grid-cols-4" : c.tiers.length === 3 ? "sm:grid-cols-2 lg:grid-cols-3" : "max-w-md"}`}>
                  {tierList(c.tiers, overrides).map((t) => (
                    <li key={t.id}>
                      <TierCard tier={t} serviceSlug={c.services[0]} headingLevel={4} />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
        </div>
        <PriceDisclosure className="mt-8" />
      </Section>

      {/* 2. Monthly managed services */}
      <Section id="monthly" eyebrow="Ongoing" title="Monthly managed services">
        <ul className="grid gap-5 sm:grid-cols-2 max-w-4xl">
          {tierList(MONTHLY_TIERS, overrides).map((t) => (
            <li key={t.id}>
              <TierCard tier={t} serviceSlug={serviceFor(t.id)} cta="Get Started" />
            </li>
          ))}
        </ul>
        <p className="mt-5 max-w-3xl text-sm text-gray-400">
          Monthly services cover defined hours and systems, listed in your proposal. Work beyond them is quoted and approved before it starts.
          Advertising spend is always paid directly to the ad platforms.
        </p>
      </Section>

      {/* 3. Enterprise */}
      <Section id="enterprise" eyebrow="Enterprise" title="Custom enterprise solutions">
        <div className="grid gap-6 lg:grid-cols-[1fr_1.4fr] items-start">
          <div className="rounded-3xl border border-white/10 bg-surface p-7">
            <Building2 className="text-brand" aria-hidden="true" />
            <p className="mt-4 text-gray-300 leading-relaxed">
              Multi-agent AI, custom ERP modules and larger platforms are scoped in a discovery phase and priced in milestones. Starting prices
              give a guide; your quotation sets the final scope, team and timeline.
            </p>
            <Link
              to="/contact"
              state={{ service: "custom-software-development" }}
              onClick={() => track("quote_request_click", { location: "pricing_enterprise" })}
              className="mt-6 min-h-11 inline-flex items-center gap-2 rounded-full bg-brand px-6 font-semibold text-on-brand hover:bg-volt"
            >
              Request a Custom Quote <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <ul className="grid gap-5 sm:grid-cols-2">
            {tierList(ENTERPRISE_TIERS, overrides).map((t) => (
              <li key={t.id}>
                <TierCard tier={t} serviceSlug={serviceFor(t.id)} />
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* 4. India subscriptions (INR, never converted) */}
      <Section id="india" tone="band" eyebrow="Devtreez India" title="Subscription plans for Indian businesses">
        <p className="max-w-3xl text-gray-300">
          Monthly business-systems plans for SMEs in India, billed in INR (excluding GST). These plans are not converted to other currencies.
        </p>
        <div className="mt-6 overflow-x-auto rounded-3xl border border-white/10">
          <table className="w-full text-left text-sm sm:text-base" data-testid="india-plans-table">
            <caption className="sr-only">Devtreez India plans in INR</caption>
            <thead className="bg-white/[0.04] text-gray-400">
              <tr>
                <th scope="col" className="px-3 sm:px-5 py-3 font-semibold">Plan</th>
                <th scope="col" className="px-3 sm:px-5 py-3 font-semibold">Monthly</th>
                <th scope="col" className="px-3 sm:px-5 py-3 font-semibold">Annual <span className="block text-xs font-normal sm:inline sm:text-sm">(12 for 10)</span></th>
              </tr>
            </thead>
            <tbody>
              {indiaPlans.map((p) => (
                <tr key={p.id} className="border-t border-white/5">
                  <th scope="row" className="px-3 sm:px-5 py-4 font-semibold">{p.name}</th>
                  <td className="px-3 sm:px-5 py-4 tabular-nums" data-testid={`india-monthly-${p.id}`}>{planPrice(p, "monthly").amount}</td>
                  <td className="px-3 sm:px-5 py-4 tabular-nums">{planPrice(p, "annual").amount ?? planPrice(p, "annual").note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <Link to="/india/plans" className="mt-6 inline-flex min-h-11 items-center gap-2 font-semibold text-brand">
          Compare India plans in detail <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </Section>

      {/* 5. FAQ */}
      <Section id="faq" eyebrow="FAQ" title="Pricing questions." width="max-w-4xl">
        <Accordion items={pricingFaqs.map((f) => ({ id: f.q, title: f.q, content: f.a }))} />
      </Section>

      <ReviewCta
        title="Need a price for your exact project?"
        text="Send your requirements and we’ll reply within one business day to arrange a call, then follow up with a written quotation."
        location="pricing_cta"
      />
    </>
  );
}
