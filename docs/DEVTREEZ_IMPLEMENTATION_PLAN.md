# Devtreez global implementation plan

Approach: extend the existing React + Vite + Firebase Hosting + Firestore app. No rebuild, no new framework,
no duplicate site or database. Nothing is deployed until explicitly approved.

## Key decisions

| Decision | Choice | Why |
|---|---|---|
| Two experiences | **Global** at `/` (services, industries, consultation) and **India** at `/india` (existing subscription plans, pillars at `/solutions/*`, `/how-it-works`, `/who-we-help`, review booking). Market switch in the header. | One codebase, one database, existing India URLs keep working. |
| Global pricing | USD is canonical: each tier stores `{ baseCurrency: "USD", basePrice }`. Displayed amounts are computed. | As specified; avoids storing converted prices. |
| India pricing | Stays in INR exactly as today, never converted. | Different commercial offer; "don't mix" rule. The USD subscription prices added on 25 Nov (not deployed) are withdrawn in favour of the global service prices. |
| Exchange rates | Browser fetch from **open.er-api.com** (free, no key, CORS, daily) → fallback **Frankfurter/ECB** (+ official USD pegs for AED and SAR) → else show USD. Cached 12 h in localStorage. Provider list is configurable. | Spark plan has no Cloud Functions; neither provider needs a key, so nothing secret reaches the browser. |
| Currency default | USD; visitor's choice saved in localStorage. India pages always show INR. | As specified. |
| Admin | `/admin` with Firebase Authentication (Google sign-in) restricted by Firestore rules to an admin email allow-list. Edits `config/site` (pricing, currency defaults, featured services) and manages `leads` (status, notes). | Free on Spark; server-side validation in rules; no custom backend needed. |
| Pricing source | Built-in defaults (`src/data/globalServices.js`, `src/data/plans.js`) are pre-rendered for SEO; the browser then applies a validated `config/site` override from Firestore if one exists. | Fast, SEO-friendly, admin-editable without redeploys. |
| Booking | Calendly inline embed when `VITE_CALENDLY_URL` is set; otherwise a time-zone-aware "request a time" form. Never shows invented availability. | No booking account exists yet. |
| Spam | Honeypot + minimum fill time + rules validation now; Firebase App Check (reCAPTCHA v3) documented as a next step (needs a site key registered by the owner). | CAPTCHA keys can't be created on the owner's behalf. |

## Phases

1. **Audit and plan** – `docs/DEVTREEZ_ARCHITECTURE_AUDIT.md`, this file.
2. **Global branding, homepage, navigation** – new hero copy and CTAs, global nav (Services, Industries, Pricing, Work, About), market switch, currency selector, light/dark section bands, error boundary.
3. **Global and India experiences** – `/india` hub; India pages labelled "Devtreez India"; India CTA kept.
4. **Multi-currency** – `lib/currency/*` (currencies, formatting, rate providers, cache, fallback), `CurrencySelector`, `Price` component, tests for USD, INR, GBP, EUR, CAD, AUD, AED (+ JPY decimals) and fallback.
5. **Services and pricing** – 10 service landing pages (`/services/:slug`) in 6 categories with the specified starting prices, `/services` index, pricing page redesign (global services, monthly managed services, enterprise, India plans, FAQ, quote CTA).
6. **Work** – six featured concept demos (3 new: AI lead management, AI appointment booking, CRM dashboard), exact concept labels, case-study template.
7. **Leads and booking** – international project form (country, website, service, budget in USD or INR, timeline, preferred contact), extended Firestore schema and rules, `/book-consultation`.
8. **Industries** – `/industries` + 8 industry pages (replaces the `/industries` → `/who-we-help` redirect).
9. **SEO and analytics** – metadata/schema for all new pages, sitemap, Search Console verification meta, new GA4 events (currency, market, service, booking, quote).
10. **Security, tests, readiness** – admin + config rules, full test run, build, responsive and keyboard checks, report `docs/DEVTREEZ_GLOBAL_IMPLEMENTATION_REPORT.md`, deployment checklist. **Wait for approval before deploying.**

## Out of scope / needs the owner

- Web3Forms key (CAPTCHA at sign-up), Calendly account, enabling Google sign-in in Firebase Authentication,
  App Check site key, WhatsApp number verification, founder details and photo for the About page,
  Search Console verification token, real client case studies and testimonials.
