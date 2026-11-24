import { plans } from "../../data/plans";

// Options and client-side validation for the lead form (mirrors the API's server-side checks).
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
export const PLAN_OPTIONS = [...plans.map((p) => p.name), "Not sure yet"];

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE = /^\+?[\d\s-]{10,16}$/;


/** Client-side checks that mirror the server's. Exported for tests. */
export function validateLead(form, { variant = "full" } = {}) {
  const e = {};
  if (!form.name.trim()) e.name = "Please tell us your name.";
  if (!EMAIL.test(form.email.trim())) e.email = "Please enter a valid work email.";
  if (form.phone.trim() && !PHONE.test(form.phone.trim())) e.phone = "Please enter a valid mobile number, e.g. +91 98765 43210.";
  if (variant !== "chat" && !form.company.trim()) e.company = "Please tell us your company name.";
  if (variant === "chat") {
    if (form.message.trim().length < 2) e.message = "Type your question first.";
  } else if (variant === "review") {
    if (form.preferredTimes.trim().length < 3) e.preferredTimes = "Tell us a few days and times that suit you.";
  } else if (form.message.trim().length < 10) {
    e.message = "A sentence or two about what’s getting in the way helps us prepare.";
  }
  if (form.preferredReply !== "email" && !form.phone.trim()) e.phone = "Add a number so we can call or WhatsApp you.";
  if (!form.consent) e.consent = "Please agree so we can reply to your enquiry.";
  return e;
}
