import { plans } from "../../data/plans";
import { services } from "../../data/globalServices";

// Options and client-side validation for the lead forms (mirrors the server-side checks in
// firestore.rules and the API).
export const BUSINESS_TYPES = [
  "Distributor / wholesaler",
  "Manufacturer",
  "Professional services",
  "Retail / e-commerce",
  "Other growing SME",
  "Starting a new business",
];
export const TEAM_SIZES = ["1–3", "4–10", "11–25", "26–50", "51+"];
export const REPLY_METHODS = [
  { value: "email", label: "Email" },
  { value: "phone", label: "Phone call" },
  { value: "whatsapp", label: "WhatsApp" },
];
export const CONTACT_METHODS = [...REPLY_METHODS, { value: "video", label: "Video call" }];
export const PLAN_OPTIONS = [...plans.map((p) => p.name), "Not sure yet"];

// International project form
export const PRIORITY_COUNTRIES = ["United States", "United Kingdom", "Canada", "Australia", "United Arab Emirates", "India"];
export const OTHER_COUNTRIES = [
  "Austria", "Bahrain", "Bangladesh", "Belgium", "Brazil", "Denmark", "Egypt", "Finland", "France", "Germany", "Hong Kong",
  "Indonesia", "Ireland", "Israel", "Italy", "Japan", "Kenya", "Kuwait", "Malaysia", "Mexico", "Nepal", "Netherlands",
  "New Zealand", "Nigeria", "Norway", "Oman", "Pakistan", "Philippines", "Poland", "Portugal", "Qatar", "Saudi Arabia",
  "Singapore", "South Africa", "South Korea", "Spain", "Sri Lanka", "Sweden", "Switzerland", "Thailand", "Turkey", "Vietnam",
  "Other",
];
export const COUNTRIES = [...PRIORITY_COUNTRIES, ...OTHER_COUNTRIES];

export const SERVICE_OPTIONS = [...services.map((s) => s.name), "Devtreez India monthly plan", "Not sure yet"];

export const BUDGETS = {
  USD: ["Under $500", "$500–$1,000", "$1,000–$2,500", "$2,500–$5,000", "$5,000–$10,000", "$10,000+"],
  INR: ["Under ₹40,000", "₹40,000–₹80,000", "₹80,000–₹2,00,000", "₹2,00,000–₹4,00,000", "₹4,00,000–₹8,00,000", "₹8,00,000+"],
};
export const TIMELINES = ["As soon as possible", "Within 1 month", "1–3 months", "3–6 months", "Just exploring"];

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE = /^\+?[\d\s()-]{8,20}$/;
const URL_LIKE = /^(https?:\/\/)?[\w-]+(\.[\w-]+)+(\/\S*)?$/i;

/** Client-side checks that mirror the server's. Exported for tests. */
export function validateLead(form, { variant = "full" } = {}) {
  const e = {};
  const v = (k) => String(form[k] ?? "").trim();
  if (!v("name")) e.name = "Please tell us your name.";
  if (!EMAIL.test(v("email"))) e.email = variant === "project" ? "Please enter a valid business email." : "Please enter a valid work email.";
  if (v("phone") && !PHONE.test(v("phone"))) e.phone = "Please enter a valid phone number, including the country code.";
  if (!["chat", "consultation"].includes(variant) && !v("company")) e.company = "Please tell us your company name.";

  if (variant === "project") {
    if (!v("country")) e.country = "Please choose your country.";
    if (!v("service")) e.service = "Please choose the service you’re interested in.";
    if (!v("budget")) e.budget = "Please choose an estimated budget.";
    if (v("websiteUrl") && !URL_LIKE.test(v("websiteUrl"))) e.websiteUrl = "Please enter a valid web address, e.g. example.com.";
  }
  if (variant === "consultation" && !v("country")) e.country = "Please choose your country.";

  if (variant === "chat") {
    if (v("message").length < 2) e.message = "Type your question first.";
  } else if (variant === "review" || variant === "consultation") {
    if (v("preferredTimes").length < 3) e.preferredTimes = "Tell us a few days and times that suit you.";
  } else if (v("message").length < 10) {
    e.message = variant === "project" ? "A few sentences about the project help us prepare." : "A sentence or two about what’s getting in the way helps us prepare.";
  }
  if (["phone", "whatsapp"].includes(form.preferredReply) && !v("phone")) e.phone = "Add a number so we can call or WhatsApp you.";
  if (!form.consent) e.consent = "Please agree so we can reply to your enquiry.";
  return e;
}
