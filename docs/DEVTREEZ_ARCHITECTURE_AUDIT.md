# Devtreez architecture audit

Date: 13 December 2026. Scope: `Devtreez/frontend` (website, deployed) and `Devtreez/backend` (API, not deployed).
No credentials, private keys or secret values are reproduced in this document.

## 1. Summary

| Area | Finding |
|---|---|
| Frontend | React 19 + Vite 7 single-page app, Tailwind CSS v4, `motion` for animation, React Router 7, `lucide-react` icons. JavaScript (no TypeScript). |
| Rendering | Every route is **pre-rendered to static HTML at build time** (`vite build --ssr` + `scripts/prerender.mjs`) and hydrated on the client. Good for SEO and first load. |
| Hosting | Firebase Hosting, site `devtreez`, project `devtreez`, custom domain www.devtreez.com. `cleanUrls`, no trailing slash, long-cache headers for `/assets` and `/images`, 301 redirects in `firebase.json`. |
| Database | Cloud Firestore (Standard edition, **location `nam5` – United States**), created 24 Nov 2026. One collection: `leads`. |
| Firebase Auth | **Not used.** No sign-in providers enabled. |
| Firebase Storage | **Not used.** |
| Cloud Functions | **None.** The project is on the free Spark plan, which does not allow Cloud Functions. |
| Backend API | `Devtreez/backend`: Express 5 + Mongoose (MongoDB Atlas) with leads, email alerts (Resend), an admin dashboard, an AI chatbot (Claude) and meeting slots. Branch `feature/site-api`. **Not deployed** (needs Atlas, Render and Resend accounts). The website works without it. |
| Analytics | GA4 (measurement ID in `.env.production`), loaded **only after cookie consent**; page views sent manually per route; event parameters whitelisted so no personal data is sent. |
| Tests | Vitest + Testing Library (95 frontend tests), Vitest + mongodb-memory-server (34 backend tests). ESLint passes. |

## 2. Frontend structure

```
src/
  App.jsx                 routes (lazy-loaded pages) + legacy redirects
  main.jsx                hydrate / render, analytics + attribution start-up
  entry-server.jsx        build-time renderer used by the pre-render script
  components/
    layout/Layout.jsx     skip link, navbar, footer, cookie banner, chat widget, scroll manager
    navbar/ footer/ hero/ chat/ consent/ cta/ forms/ pricing/ projects/ demos/ theme/ ui/
  data/                   content as data: plans, solutions (India pillars), segments, siteContent, redirects
  lib/                    analytics, attribution, api, leads (multi-channel delivery), firebaseApp,
                          currency (INR/USD, added 25 Nov, not deployed), siteConfig, chatAnswers, theme
  pages/                  one file per route
  seo/                    meta.js (titles, descriptions, canonical, JSON-LD), Seo.jsx (client head sync)
  test/                   Vitest suites
scripts/prerender.mjs     writes dist/<route>.html, 404.html, sitemap.xml (real lastmod), robots.txt
firestore.rules           Firestore security rules
```

Untracked files from an earlier, separate piece of work (membership/checkout: `LaunchpadPage`, `MembershipPage`,
`MembershipWelcomePage`, `OrderPage`, `lib/orders.js`, `data/launchpad.js`, `data/membership.js`) are not routed and
are preserved untouched (also saved on branch `backup/wip-membership-checkout-2026-11-24`). `docs/educationos/` and
`founder/` are unrelated folders and are left alone.

## 3. Routes (current)

| Route | Purpose |
|---|---|
| `/` | Home: India managed business-systems positioning |
| `/solutions`, `/solutions/:slug` (6) | India solution pillars (launch & compliance coordination, managed IT, CRM, digital growth, AI automation, custom software) |
| `/pricing` | India subscription plans (Essential / Growth / Business Pro / Custom), INR (+ USD toggle added 25 Nov, not deployed) |
| `/how-it-works`, `/who-we-help` | India operating rhythm, segments |
| `/work`, `/projects/:slug` (6), `/technology-lab` | Interactive concept demos |
| `/about`, `/contact`, `/book-business-systems-review`, `/careers` (noindex) | Company, lead capture |
| `/privacy`, `/terms`, `/cookies` | Legal |
| 301s | `/services`→`/solutions`, `/projects`→`/work`, `/technologies`→`/technology-lab`, `/industries`→`/who-we-help`, `/book-meeting`→`/book-business-systems-review` |

## 4. Lead capture

- Forms: contact (full qualification), home (compact), review request (preferred times), chat "send to the team".
- Validation: client-side (`components/forms/leadSchema.js`) **and** server-side in Firestore rules.
- Spam: hidden honeypot field. No CAPTCHA/App Check yet.
- Delivery (`lib/leads.js`): every configured channel in parallel, success when any one accepts:
  Firestore `leads` (on), Web3Forms email (**key not yet obtained** – sign-up is behind a CAPTCHA), Devtreez API (off), webhook (off).
- **Email notification is therefore not live**; enquiries are only in Firestore.

### Firestore `leads` document (current)

`name, email, phone?, company?, city?, businessType?, teamSize?, needs[]?, currentTools?, planInterest?, preferredReply?,
preferredTimes?, message?, consent (true), source (contact|home|review-request|chat), formId?, page?, attribution{utm_*,
landingPage, referrer}?, status ('new'), createdAt (server time)`

### Firestore rules (current)

`leads`: create only, with field whitelist, types/sizes, `consent == true`, `status == 'new'`, `createdAt == request.time`;
no read/update/delete from clients. Everything else denied. Verified live: public read 403, invalid create 403,
other collections 403.

## 5. Pricing (current)

`src/data/plans.js` is the single source: four India plans with exact INR strings, comparison rows, AI allowances,
shared-scope and regulated-services statements, FAQs. `planPrice()` formats per billing period (and currency since 25 Nov).
No admin-editable pricing; changes need a code deploy.

## 6. SEO

Unique title/description/canonical/OG/Twitter per route, Organization + ProfessionalService + WebSite JSON-LD on every
page, BreadcrumbList on inner pages, Service + Offer on pricing, FAQPage only where FAQs are visible, sitemap with real
`lastmod`, robots.txt. One H1 per page (tested). No hreflang (single language).

## 7. Security observations

- Firebase web config in `src/lib/firebaseApp.js` and root `firebase.js` is public by design; access is governed by rules.
- Root `firebase.js` is an unused Firebase console snippet that would start analytics without consent if imported. Recommend deleting.
- No secrets in the frontend bundle (GA ID and future Web3Forms key are public identifiers).
- Backend secrets are environment variables only; `.env` is git-ignored.

## 8. Gaps against the global brief

1. Positioning and navigation are India-only; no global services, industries, consultation booking or market selector.
2. Currency: only INR/USD toggle; no exchange rates, no 12-currency support, no header selector.
3. No admin sign-in, no protected pricing configuration, no lead management UI on Firebase.
4. Contact form lacks country, website, service, budget, timeline, preferred contact.
5. Work section lacks lead-management, appointment-booking and CRM-dashboard demos; labels need the exact
   "Concept Demonstration – Not a Client Project" wording.
6. Email notifications blocked on the Web3Forms key; booking has no calendar integration.
7. Constraints: Spark plan (no Cloud Functions), Firestore in `nam5`, no Java locally (rules emulator tests not possible).
