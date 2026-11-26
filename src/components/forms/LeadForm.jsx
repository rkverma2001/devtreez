import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import { solutions } from "../../data/solutions";
import { leadsEnabled, submitLead } from "../../lib/leads";
import { track } from "../../lib/analytics";
import Honeypot from "../ui/Honeypot";
import { ChoiceGroup, Field } from "./FormFields";
import ContactOptions from "./ContactOptions";
import { PLAN_OPTIONS, REPLY_METHODS, BUSINESS_TYPES, TEAM_SIZES, validateLead } from "./leadSchema";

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
  website: "",
};


/**
 * Lead qualification form. `variant="full"` is the contact page form; `variant="compact"`
 * is the short form at the end of the home page.
 */
export default function LeadForm({ variant = "full", formId = "contact", source = "contact", submitLabel = "Send enquiry", initial = {}, successEvent = "lead_form_submit" }) {
  const [form, setForm] = useState({ ...empty, ...initial });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | success | error
  const [serverError, setServerError] = useState("");
  const [slow, setSlow] = useState(false);
  const started = useRef(false);
  const formRef = useRef(null);
  const full = variant === "full";
  const review = variant === "review";

  const onStart = () => {
    if (started.current) return;
    started.current = true;
    track("lead_form_start", { form_id: formId });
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
    setStatus("sending");
    try {
      const { website, ...rest } = form;
      await submitLead({ ...rest, website, source, formId });
      setStatus("success");
      track(successEvent, { form_id: formId });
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
    return (
      <div role="status" className="rounded-3xl border border-brand/40 bg-brand/[0.08] p-8 text-center">
        <CheckCircle2 className="mx-auto h-14 w-14 text-brand" aria-hidden="true" />
        <h3 className="mt-5 font-display text-2xl font-bold">Thanks, {form.name.trim().split(" ")[0]}. We’ve got it.</h3>
        <p className="mt-3 text-gray-300">
          {review
            ? `This is a request, not a confirmed booking. We’ll reply by ${REPLY_METHODS.find((r) => r.value === form.preferredReply)?.label.toLowerCase()} within one business day to confirm a time.`
            : `We’ll reply by ${REPLY_METHODS.find((r) => r.value === form.preferredReply)?.label.toLowerCase()} within one business day with next steps for your free Business Systems Review.`}
        </p>
      </div>
    );
  }

  return (
    <form ref={formRef} method="post" onSubmit={submit} onFocus={onStart} noValidate aria-describedby={serverError ? `${formId}-server-error` : undefined} className="relative grid gap-5 sm:grid-cols-2">
      <Field label="Your name" name="name" value={form.name} onChange={set("name")} error={errors.name} autoComplete="name" required />
      <Field label="Work email" name="email" type="email" value={form.email} onChange={set("email")} error={errors.email} autoComplete="email" inputMode="email" required />
      <Field label="Mobile / WhatsApp" name="phone" type="tel" optional={full ? undefined : true} value={form.phone} onChange={set("phone")} error={errors.phone} autoComplete="tel" inputMode="tel" hint={full ? "Optional, unless you’d like a call or WhatsApp reply." : undefined} />
      <Field label="Company" name="company" value={form.company} onChange={set("company")} error={errors.company} autoComplete="organization" required />

      {full && (
        <>
          <Field label="City and country" name="city" optional value={form.city} onChange={set("city")} error={errors.city} autoComplete="address-level2" />
          <Field label="Business type" name="businessType" as="select" optional value={form.businessType} onChange={set("businessType")} error={errors.businessType}>
            <option value="" className="bg-ink">Choose one</option>
            {BUSINESS_TYPES.map((t) => (
              <option key={t} className="bg-ink">{t}</option>
            ))}
          </Field>
          <Field label="Team size" name="teamSize" as="select" optional value={form.teamSize} onChange={set("teamSize")} error={errors.teamSize}>
            <option value="" className="bg-ink">Choose one</option>
            {TEAM_SIZES.map((t) => (
              <option key={t} className="bg-ink">{t} people</option>
            ))}
          </Field>
          <Field label="Plan interest / budget" name="planInterest" as="select" optional value={form.planInterest} onChange={set("planInterest")} error={errors.planInterest}>
            <option value="" className="bg-ink">Choose one</option>
            {PLAN_OPTIONS.map((p) => (
              <option key={p} className="bg-ink">{p}</option>
            ))}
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
        label={review ? "Anything we should know beforehand?" : "What’s getting in the way of growth?"}
        name="message"
        as="textarea"
        rows={full ? 5 : 4}
        className="sm:col-span-2"
        value={form.message}
        onChange={set("message")}
        error={errors.message}
        optional={review || undefined}
        required={!review}
      />

      <ChoiceGroup
        legend="How should we reply?"
        name="preferredReply"
        type="radio"
        className="sm:col-span-2"
        columns="grid-cols-3"
        options={REPLY_METHODS}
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
