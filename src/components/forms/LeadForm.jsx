import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import { solutions } from "../../data/solutions";
import { leadsEnabled, submitLead } from "../../lib/leads";
import { track } from "../../lib/analytics";
import Honeypot from "../ui/Honeypot";
import { ChoiceGroup, Field } from "./FormFields";
import ContactOptions from "./ContactOptions";
import {
  BUDGETS,
  BUSINESS_TYPES,
  CONTACT_METHODS,
  OTHER_COUNTRIES,
  PLAN_OPTIONS,
  PRIORITY_COUNTRIES,
  REPLY_METHODS,
  SERVICE_OPTIONS,
  TEAM_SIZES,
  TIMELINES,
  validateLead,
} from "./leadSchema";

const empty = {
  name: "",
  email: "",
  phone: "",
  company: "",
  city: "",
  businessType: "",
  teamSize: "",
  needs: [],
  currentTools: "",
  message: "",
  planInterest: "",
  preferredTimes: "",
  preferredReply: "email",
  consent: false,
  // international project form
  country: "",
  websiteUrl: "",
  service: "",
  budget: "",
  budgetCurrency: "USD",
  timeline: "",
  timezone: "",
  // honeypot (spam trap): never shown to people
  website: "",
};

const opt = (v, label = v) => (
  <option key={v} value={v} className="bg-ink">
    {label}
  </option>
);

const visitorTimeZone = () => {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone ?? "";
  } catch {
    return "";
  }
};

/**
 * Lead forms.
 *  - "project":      international project enquiry (contact page, global home page)
 *  - "consultation": request a consultation time (when no booking calendar is connected)
 *  - "full" / "compact" / "review": Devtreez India forms
 */
export default function LeadForm({ variant = "full", formId = "contact", source = "contact", submitLabel = "Send enquiry", initial = {}, successEvent = "lead_form_submit" }) {
  const [form, setForm] = useState({ ...empty, ...initial });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | success | error
  const [serverError, setServerError] = useState("");
  const [slow, setSlow] = useState(false);
  const started = useRef(false);
  const human = useRef(false);
  const formRef = useRef(null);
  const full = variant === "full";
  const review = variant === "review";
  const project = variant === "project";
  const consultation = variant === "consultation";
  const international = project || consultation;

  // Pre-fill the visitor's time zone for consultation requests (they can change it).
  // Done after hydration (not in the initial state) so the pre-rendered HTML still matches.
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- syncing with the device's time zone
    if (consultation) setForm((f) => (f.timezone ? f : { ...f, timezone: visitorTimeZone() }));
  }, [consultation]);

  const onStart = () => {
    if (started.current) return;
    started.current = true;
    track("lead_form_start", { form_id: formId });
  };
  const markHuman = () => {
    human.current = true;
  };

  // On a free-tier server the first request after a quiet spell can take a while; say so.
  useEffect(() => {
    if (status !== "sending") return;
    const id = setTimeout(() => setSlow(true), 6000);
    return () => {
      clearTimeout(id);
      setSlow(false);
    };
  }, [status]);

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    const found = validateLead(form, { variant });
    setErrors(found);
    setServerError("");
    if (Object.keys(found).length) {
      track("lead_form_error", { form_id: formId, error_type: "validation", field_count: Object.keys(found).length });
      requestAnimationFrame(() => formRef.current?.querySelector('[aria-invalid="true"], fieldset[aria-describedby] input')?.focus());
      return;
    }
    // Spam: submissions with no keyboard or pointer input at all are almost always bots.
    // Show the normal success state but send nothing.
    if (!human.current) {
      setStatus("success");
      return;
    }
    setStatus("sending");
    try {
      const payload = { ...form, source, formId };
      if (!international) {
        for (const k of ["country", "websiteUrl", "service", "budget", "budgetCurrency", "timeline", "timezone"]) delete payload[k];
      } else if (!payload.budget) {
        delete payload.budgetCurrency;
      }
      await submitLead(payload);
      setStatus("success");
      track(successEvent, { form_id: formId, ...(project && { service: form.service }) });
    } catch (error) {
      setStatus("error");
      setErrors(error.fields ?? {});
      setServerError(error.message);
      track("lead_form_error", { form_id: formId, error_type: error.status ? "server" : "network" });
    }
  };

  if (!leadsEnabled) {
    return (
      <div className="rounded-3xl border border-white/10 bg-surface p-7" data-testid="lead-form-unavailable">
        <p className="text-gray-200">Our online form isn’t available at the moment. Please contact us directly and we’ll reply within one business day.</p>
        <ContactOptions location={formId} className="mt-5" />
      </div>
    );
  }

  if (status === "success") {
    const method = CONTACT_METHODS.find((r) => r.value === form.preferredReply)?.label.toLowerCase() ?? "email";
    return (
      <div role="status" className="rounded-3xl border border-brand/40 bg-brand/[0.08] p-8 text-center">
        <CheckCircle2 className="mx-auto h-14 w-14 text-brand" aria-hidden="true" />
        <h3 className="mt-5 font-display text-2xl font-bold">Thanks, {form.name.trim().split(" ")[0]}. We’ve got it.</h3>
        <p className="mt-3 text-gray-300">
          {review || consultation
            ? `This is a request, not a confirmed booking. We’ll reply by ${method} within one business day to confirm a time.`
            : project
              ? `We’ll reply by ${method} within one business day with next steps and, if it helps, a time for a free consultation.`
              : `We’ll reply by ${method} within one business day with next steps for your free Business Systems Review.`}
        </p>
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      method="post"
      onSubmit={submit}
      onFocus={onStart}
      onKeyDown={markHuman}
      onPointerDown={markHuman}
      noValidate
      aria-describedby={serverError ? `${formId}-server-error` : undefined}
      className="relative grid gap-5 sm:grid-cols-2"
    >
      <Field label={international ? "Full name" : "Your name"} name="name" value={form.name} onChange={set("name")} error={errors.name} autoComplete="name" required />
      <Field label={project ? "Business email" : "Work email"} name="email" type="email" value={form.email} onChange={set("email")} error={errors.email} autoComplete="email" inputMode="email" required />

      <Field
        label={international ? "Company name" : "Company"}
        name="company"
        value={form.company}
        onChange={set("company")}
        error={errors.company}
        autoComplete="organization"
        optional={consultation || undefined}
        required={!consultation}
      />

      {international && (
        <Field label="Country" name="country" as="select" value={form.country} onChange={set("country")} error={errors.country} autoComplete="country-name" required>
          <option value="" className="bg-ink">Choose your country</option>
          <optgroup label="Common">{PRIORITY_COUNTRIES.map((c) => opt(c))}</optgroup>
          <optgroup label="All countries">{OTHER_COUNTRIES.map((c) => opt(c))}</optgroup>
        </Field>
      )}

      <Field
        label={international ? "Phone / WhatsApp" : "Mobile / WhatsApp"}
        name="phone"
        type="tel"
        optional={full ? undefined : true}
        value={form.phone}
        onChange={set("phone")}
        error={errors.phone}
        autoComplete="tel"
        inputMode="tel"
        hint={full || international ? "Include the country code. Needed only for a call or WhatsApp reply." : undefined}
      />

      {project && (
        <>
          <Field label="Website" name="websiteUrl" optional value={form.websiteUrl} onChange={set("websiteUrl")} error={errors.websiteUrl} autoComplete="url" inputMode="url" placeholder="example.com" />
          <Field label="Service you’re interested in" name="service" as="select" value={form.service} onChange={set("service")} error={errors.service} required>
            <option value="" className="bg-ink">Choose a service</option>
            {SERVICE_OPTIONS.map((s) => opt(s))}
          </Field>
          <Field label="Expected timeline" name="timeline" as="select" optional value={form.timeline} onChange={set("timeline")} error={errors.timeline}>
            <option value="" className="bg-ink">Choose one</option>
            {TIMELINES.map((t) => opt(t))}
          </Field>
          <ChoiceGroup
            legend="Budget currency"
            name="budgetCurrency"
            type="radio"
            columns="grid-cols-2"
            options={[
              { value: "USD", label: "US dollars (USD)" },
              { value: "INR", label: "Indian rupees (INR)" },
            ]}
            value={form.budgetCurrency}
            onChange={(budgetCurrency) => setForm((f) => ({ ...f, budgetCurrency, budget: "" }))}
          />
          <Field label="Estimated project budget" name="budget" as="select" value={form.budget} onChange={set("budget")} error={errors.budget} required>
            <option value="" className="bg-ink">Choose a range</option>
            {BUDGETS[form.budgetCurrency].map((b) => opt(b))}
          </Field>
        </>
      )}

      {consultation && (
        <>
          <Field label="Your time zone" name="timezone" value={form.timezone} onChange={set("timezone")} error={errors.timezone} hint="Detected from your device; change it if needed." />
          <Field label="Topic" name="service" as="select" optional value={form.service} onChange={set("service")} error={errors.service}>
            <option value="" className="bg-ink">Choose a topic</option>
            {SERVICE_OPTIONS.map((s) => opt(s))}
          </Field>
          <Field
            label="Preferred days and times"
            name="preferredTimes"
            className="sm:col-span-2"
            value={form.preferredTimes}
            onChange={set("preferredTimes")}
            error={errors.preferredTimes}
            placeholder="e.g. Tue or Wed, 9:00–11:00 my time"
            hint="Calls are 20–30 minutes by video. We’ll confirm a time that overlaps with your working day."
            required
          />
        </>
      )}

      {full && (
        <>
          <Field label="City and country" name="city" optional value={form.city} onChange={set("city")} error={errors.city} autoComplete="address-level2" />
          <Field label="Business type" name="businessType" as="select" optional value={form.businessType} onChange={set("businessType")} error={errors.businessType}>
            <option value="" className="bg-ink">Choose one</option>
            {BUSINESS_TYPES.map((t) => opt(t))}
          </Field>
          <Field label="Team size" name="teamSize" as="select" optional value={form.teamSize} onChange={set("teamSize")} error={errors.teamSize}>
            <option value="" className="bg-ink">Choose one</option>
            {TEAM_SIZES.map((t) => opt(t, `${t} people`))}
          </Field>
          <Field label="Plan interest / budget" name="planInterest" as="select" optional value={form.planInterest} onChange={set("planInterest")} error={errors.planInterest}>
            <option value="" className="bg-ink">Choose one</option>
            {PLAN_OPTIONS.map((p) => opt(p))}
          </Field>
          <ChoiceGroup
            legend="What do you need help with?"
            name="needs"
            optional
            className="sm:col-span-2"
            options={solutions.map((s) => ({ value: s.slug, label: s.shortName }))}
            value={form.needs}
            onChange={(needs) => setForm((f) => ({ ...f, needs }))}
            error={errors.needs}
          />
          <Field label="Current tools" name="currentTools" optional className="sm:col-span-2" value={form.currentTools} onChange={set("currentTools")} error={errors.currentTools} placeholder="e.g. Tally, Zoho, Google Workspace, Excel, WhatsApp Business" />
        </>
      )}

      {review && (
        <>
          <ChoiceGroup
            legend="What would you like to cover?"
            name="needs"
            optional
            className="sm:col-span-2"
            options={solutions.map((s) => ({ value: s.slug, label: s.shortName }))}
            value={form.needs}
            onChange={(needs) => setForm((f) => ({ ...f, needs }))}
            error={errors.needs}
          />
          <Field
            label="Preferred days and times (IST)"
            name="preferredTimes"
            className="sm:col-span-2"
            value={form.preferredTimes}
            onChange={set("preferredTimes")}
            error={errors.preferredTimes}
            placeholder="e.g. Tue or Wed afternoon, Fri 11:00–13:00"
            hint="Reviews run Monday to Friday, 10:00–18:00 IST, by video or phone."
            required
          />
        </>
      )}

      <Field
        label={project ? "Project description" : review || consultation ? "Anything we should know beforehand?" : "What’s getting in the way of growth?"}
        name="message"
        as="textarea"
        rows={full || project ? 5 : 4}
        className="sm:col-span-2"
        value={form.message}
        onChange={set("message")}
        error={errors.message}
        optional={review || consultation || undefined}
        required={!(review || consultation)}
        placeholder={project ? "What do you want to build or automate? Who is it for, and what does success look like?" : undefined}
      />

      <ChoiceGroup
        legend={international ? "Preferred contact method" : "How should we reply?"}
        name="preferredReply"
        type="radio"
        className="sm:col-span-2"
        columns={international ? "grid-cols-2 sm:grid-cols-4" : "grid-cols-3"}
        options={international ? CONTACT_METHODS : REPLY_METHODS}
        value={form.preferredReply}
        onChange={(preferredReply) => setForm((f) => ({ ...f, preferredReply }))}
        error={errors.preferredReply}
      />

      <div className="sm:col-span-2">
        <label className="flex min-h-11 items-start gap-3 text-sm text-gray-300 cursor-pointer">
          <input
            type="checkbox"
            name="consent"
            checked={form.consent}
            onChange={(e) => setForm((f) => ({ ...f, consent: e.target.checked }))}
            aria-invalid={errors.consent ? "true" : undefined}
            aria-describedby={errors.consent ? `${formId}-consent-error` : undefined}
            className="mt-1 h-4 w-4 shrink-0 accent-[#22c55e]"
          />
          <span>
            I agree that Devtreez may use these details to reply to my enquiry, as described in the{" "}
            <Link to="/privacy" className="text-brand underline underline-offset-2">privacy policy</Link>.
          </span>
        </label>
        {errors.consent && <p id={`${formId}-consent-error`} className="mt-1.5 text-xs text-red-400">{errors.consent}</p>}
      </div>

      <Honeypot value={form.website} onChange={set("website")} />

      {serverError && (
        <p id={`${formId}-server-error`} role="alert" className="sm:col-span-2 rounded-xl border border-red-400/40 bg-red-400/10 px-4 py-3 text-sm text-red-300">
          {serverError}
        </p>
      )}

      {slow && (
        <p role="status" className="sm:col-span-2 text-sm text-gray-300">
          Still sending: our server is waking up, which can take up to a minute. Please keep this page open.
        </p>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="sm:col-span-2 group min-h-12 flex items-center justify-center gap-2 rounded-full bg-brand hover:bg-volt px-7 py-4 font-semibold text-on-brand transition-colors cursor-pointer disabled:opacity-60 disabled:cursor-wait"
      >
        {status === "sending" ? (
          <>
            <Loader2 size={18} className="animate-spin" aria-hidden="true" /> Sending…
          </>
        ) : (
          <>
            {submitLabel} <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" aria-hidden="true" />
          </>
        )}
      </button>
    </form>
  );
}
