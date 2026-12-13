# Devtreez Global – Implementation Report

Date: 13 December 2026 · Branch: `website-redesign` · Status: **implemented and tested locally, not deployed**

See also: [Architecture audit](DEVTREEZ_ARCHITECTURE_AUDIT.md) · [Implementation plan](DEVTREEZ_IMPLEMENTATION_PLAN.md) · [Case study template](CASE_STUDY_TEMPLATE.md)

## 1. Summary

The site is now a global technology company website with a separate Devtreez India experience. Nothing was rebuilt from scratch, no existing feature or Firestore collection was removed, and no production data was touched.

| Area | What changed |
|---|---|
| Positioning | New global home (`/`) with the requested H1, subheading, CTAs and trust line. The previous India home moved to `/india`, and the INR plans moved to `/india/plans`. A Global/India market switch sits in the header. India compliance messaging stays on India pages. |
| Services | Ten service landing pages at `/services/:slug` (including the eight SEO pages requested), grouped into the six categories. All carry the exact USD starting prices, labelled as indicative. |
| Pricing | `/pricing` has project services, monthly managed services, enterprise, India subscriptions (INR), FAQ and a quote CTA. |
| Currency | Header currency selector with 12 currencies. USD is canonical. Conversion is for display only, approximate, labelled, dated and attributed, and falls back to USD. |
| Work | Six concept demos, each labelled "Concept Demonstration – Not a Client Project". Three new interactive demos (lead scoring, appointment booking, CRM dashboard). Case study template and data model added. |
| About | Rewritten honestly: remote-first, based in India. No invented team, offices, clients, certifications or partners. |
| Leads | International project form plus a consultation request form. Spam protection (honeypot plus a human-interaction check). Leads go to Firestore `leads` and the email channel. |
| Booking | `/book-consultation` embeds Calendly when `VITE_CALENDLY_URL` is set. Otherwise it shows a time-request form ("not a confirmed booking"). No fake availability is shown. |
| Industries | Eight industry pages at `/industries/:slug`. |
| SEO | Unique titles and descriptions; Organization, Service (USD offers), FAQPage and BreadcrumbList schema; sitemap of 51 URLs; `/admin` is noindex. No hreflang, because there are no translated or regional duplicates. |
| Analytics | New GA4 events: `currency_change`, `market_switch`, `cta_click`, `view_pricing`, `service_view`, `industry_view`, `quote_request_click`, `booking_request_submit`, `consultation_booked`. Parameters are whitelisted and contain no personal data. |
| Admin | `/admin`: Google sign-in for `hello@devtreez.com` only. Manage lead status and notes, and edit prices and currency defaults (Firestore `config/site`). Protected by Firestore rules. |

### Decision you should know about
The USD subscription prices from the previous commit ($99/$199/$399/$599 per month, never deployed) were **withdrawn**. The brief prices international work as projects (Starter Website $499 and so on), and quoting both would confuse buyers. India subscriptions remain INR-only. The FAQ answers "Are these plans available outside India?" by pointing to project pricing.

## 2. Files

**New**
- `src/lib/currency/`: `currencies.js`, `format.js`, `rates.js`, `store.js`
- `src/components/currency/`: `CurrencySelector.jsx`, `Price.jsx`
- `src/components/pricing/TierCard.jsx`
- `src/components/ui/ErrorBoundary.jsx`
- `src/components/demos/`: `LeadManagementDemo.jsx`, `AppointmentDemo.jsx`, `CrmDashboardDemo.jsx`
- `src/data/`: `globalServices.js`, `industries.js`, `globalContent.js`, `company.js`, `caseStudies.js`
- `src/lib/useIsClient.js`
- `src/pages/`: `HomePage.jsx` (global), `ServicesPage.jsx`, `ServiceDetailPage.jsx`, `IndustriesPage.jsx`, `IndustryDetailPage.jsx`, `PricingPage.jsx` (global), `BookConsultationPage.jsx`, `AdminPage.jsx`
- `src/test/`: `globalPricing.test.jsx`, `currency.test.js` (replaces the old one)
- `docs/`: this report, the audit, the plan, `CASE_STUDY_TEMPLATE.md`

**Renamed**
- `HomePage.jsx` → `IndiaHomePage.jsx`
- `PricingPage.jsx` → `IndiaPlansPage.jsx`

**Deleted**
- `components/pricing/CurrencyToggle.jsx`
- `lib/currency.js` (old INR/USD toggle)

**Modified**
- `App.jsx` (routes)
- Components:
  - Navbar, Footer, HeroSection, HeroReel, ReviewCta
  - Section (light band tone), Layout (error boundary), Honeypot (label no longer confused with the website field)
  - PlanCards, PlanComparison, BillingToggle, ProjectCard, DemoFrame, `demos/index.js`
  - ChatWidget, LeadForm, `leadSchema.js`
- Data: `siteContent.js`, `plans.js`, `redirects.js`
- Lib: `leads.js`, `siteConfig.js`, `analytics.js`, `chatAnswers.js`
- `seo/meta.js`, `index.css`
- Pages: About, Contact, Work, ProjectDetail, Legal, plus the India pages (HowItWorks, Solutions, SolutionDetail, WhoWeHelp)
- Tests: routes, nav, pricing, chat, seo
- Config: `firestore.rules`, `firebase.json` (redirects), `.env.production`

## 3. Firebase changes (none deployed yet)

**Firestore rules (`firestore.rules`)**
- `leads`:
  - Create stays public but strictly validated: allowed keys only, types and lengths, consent required, and source, reply-method and budget currency limited to fixed lists.
  - Read is admin-only.
  - Update is admin-only and limited to `status`, `notes`, `updatedAt` and `updatedBy`. `updatedAt` must equal the server time and `updatedBy` must be the admin's email.
  - Delete is denied to everyone.
- `config/site`:
  - Public read, because prices are public.
  - Admin-only create and update, validated per field: known tier ids only, prices from 1 to 1,000,000, INR plan text such as `₹4,999`, and currency codes from the supported list.
- Every other path is denied.
- Admin means a signed-in user with a **verified** email: either `hello@devtreez.com` or an owner account listed by its Firebase user ID (personal emails are kept out of the public repo).

**Console steps needed before the admin page works**
1. ~~Enable the Google provider~~ done 13 Dec 2026.
2. ~~Authorize `www.devtreez.com` and `devtreez.com`~~ done 13 Dec 2026.
3. Optionally create `config/site` from `/admin`. The site uses the built-in prices until it exists.

**Rules are not compiled or tested locally.** The emulator needs Java, which isn't installed. `firebase deploy --only firestore:rules` compiles them and refuses to deploy if there's an error, so a typo can't go live. It's still worth one manual test after deploying: submit a lead from the live site and change its status in `/admin`.

## 4. Data schema

**`leads/{id}`**
- New optional fields: `country`, `websiteUrl`, `service`, `budget`, `budgetCurrency` (`USD` | `INR`), `timeline`, `timezone`.
- New sources: `consultation`, `home`.
- New reply method: `video`.
- Admin fields: `status` (new/contacted/qualified/proposal/won/lost/spam), `notes[]`, `updatedAt`, `updatedBy`.
- Existing documents stay valid.

**`config/site`**
```
{
  tiers:    { "<tier-id>": { price: number } },               // USD starting prices
  plans:    { "<plan-id>": { monthly: "₹4,999", annual: "₹49,990" } },
  currency: { default: "USD", supported: ["USD","INR",...] },
  updatedAt, updatedBy
}
```
The frontend sanitises this document again (`sanitiseSiteConfig`), so a bad value falls back to the built-in price.

## 5. Environment variables (all public build-time values; there are no secrets in the frontend)

| Variable | Purpose | Current |
|---|---|---|
| `VITE_GA_ID` | GA4 measurement id | set |
| `VITE_FIRESTORE_LEADS` | store leads in Firestore | `true` |
| `VITE_FIRESTORE_CONFIG` | read admin pricing config | `true` |
| `VITE_WEB3FORMS_KEY` | email notifications (public access key) | **empty – pending** |
| `VITE_CALENDLY_URL` | Calendly page for consultations | **empty – form fallback** |
| `VITE_GSC_VERIFICATION` | Search Console meta token | empty |
| `VITE_API_URL`, `VITE_LEAD_WEBHOOK_URL` | optional backend or webhook | unset |

## 6. Exchange-rate configuration

- **Primary:** `open.er-api.com/v6/latest/USD`. It is free, needs no key, allows CORS, covers all 12 currencies, and asks for an attribution link, which is shown in the price disclosure.
- **Fallback:** Frankfurter (European Central Bank reference rates), plus the official USD pegs for AED (3.6725) and SAR (3.75).
- **Cache:** localStorage `dtz-fx-v1`. It refreshes after 12 hours. A cache up to 7 days old is used if both providers fail, and older than that falls back to USD.
- **Validation:** rates must be finite and positive, otherwise they're dropped. No rate is hardcoded except the two official pegs.
- **Display:** shown as "≈ £773" with the line "Amounts in GBP are approximate conversions from US dollars … updated {date}". The selected currency never changes contract, invoice or payment currency, tax treatment or quotation, and the site says so.
- **Changing provider:** edit `RATE_PROVIDERS` in `src/lib/currency/rates.js`. A keyed provider must sit behind a backend endpoint, never in the frontend.

## 7. Test results (13 Dec 2026)

- `npm run lint`: 0 errors.
- `npx vitest run`: **11 files, 154 tests passed**. Coverage includes:
  - Currency formatting for USD, INR, GBP, EUR, CAD, AUD, AED, NZD, SGD and JPY.
  - Rounding, persistence, USD fallback on failure, stale-cache limit, and admin price override.
  - India plans staying INR.
  - Routes and H1s, navigation and the market switch, the chat, and SEO/schema.
- `npm run build`: 54 prerendered pages, each with exactly one H1, unique titles and no `href="#"` links. Sitemap has 51 URLs.
- Browser checks on the built site (Edge via Playwright):
  - 15 key pages at 360, 390, 768, 1024, 1440 and 1920 px: no horizontal overflow, no console errors, no tap targets under 32 px.
  - Header fits at 1280 px.
  - Currency changes from the header update prices without a reload and persist after reload.
  - The project form validates, then submits country, website, budget and budget currency.
  - The consultation form sends the visitor's detected time zone.
  - No personal data in any URL.
  - Redirects return 301; unknown pages return 404.
  - The skip link comes first; the Services menu opens with Enter and closes with Escape.

## 8. Deployment checklist (waiting for your approval)

1. Review the site locally: `npm run build` then `npm run preview`.
2. Firebase console: enable the Google sign-in provider and add the authorized domains (section 3).
3. Optional: set `VITE_CALENDLY_URL` and `VITE_WEB3FORMS_KEY` in `.env.production`, then rebuild.
4. Deploy: `firebase deploy --only firestore:rules,hosting`.
5. Smoke test on www.devtreez.com:
   - Home, `/pricing` (switch to GBP), `/india/plans`.
   - Submit a test enquiry and confirm it appears in `/admin`.
   - Search Console: resubmit `sitemap.xml`.
6. Rollback: Firebase console → Hosting → release history → roll back. For rules, redeploy the previous `firestore.rules` from git (`git show e72da3e:firestore.rules`).

## 9. Known limitations

- **Free Spark plan, no Cloud Functions.**
  - Lead validation runs in Firestore rules, not a server.
  - There is no server-side email: email needs the Web3Forms key, which requires you to complete their human check, or the backend on Render.
- **Firestore region is nam5 (US).** This is stated in the privacy policy, and it cannot be changed without deleting the database.
- **Firestore rules are untested locally** (no Java).
- **Bot protection is a honeypot plus an interaction check.** Firebase App Check with reCAPTCHA v3 is recommended next, and needs a site key you create.
- **Owner approval needed for drafted content:**
  - Managed IT monthly limits (6 support hours, 10 users, replies within 1 business day).
  - INR budget brackets.
  - Industry copy.
- **Founder name, photo and bio are empty** in `src/data/company.js`. The About page omits them until filled.
- **No real case studies yet.** Add them through `src/data/caseStudies.js` using the template.
- **The backend chatbot** (Devtreez/backend, not deployed) still has India-only knowledge. The on-site instant answers are updated.
- **`firebase.js` at the repo root is unused** and is left in place.

## 10. Next steps

1. Approve deployment (section 8).
2. Finish the Web3Forms sign-up, or deploy the backend, so leads also arrive by email.
3. Create a Calendly page and set `VITE_CALENDLY_URL`.
4. Add founder details, and replace concept demos with real case studies as projects complete.
5. Enable App Check, and verify the domain in Search Console.
6. Update the backend chatbot knowledge base for the global positioning.
