import { useId } from "react";

export const inputClass =
  "w-full min-h-11 px-4 py-3 rounded-xl bg-white/5 border border-white/15 text-white placeholder:text-gray-500 focus:outline-none focus:border-brand focus:ring-2 focus:ring-brand/40 transition aria-[invalid=true]:border-red-400";

/** Labelled text input, select or textarea with an error message wired via aria-describedby. */
export function Field({ label, name, error, optional, hint, as = "input", className = "", children, ...props }) {
  const id = `${name}-${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  const describedBy = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(" ") || undefined;
  const Control = as;
  return (
    <div className={className}>
      <label htmlFor={id} className="block text-sm text-gray-200 mb-2">
        {label}
        {optional && <span className="text-gray-400"> (optional)</span>}
      </label>
      <Control
        id={id}
        name={name}
        aria-invalid={error ? "true" : undefined}
        aria-describedby={describedBy}
        className={`${inputClass} ${as === "textarea" ? "resize-y" : ""}`}
        {...props}
      >
        {children}
      </Control>
      {hint && <p id={`${id}-hint`} className="mt-1.5 text-xs text-gray-400">{hint}</p>}
      {error && <p id={`${id}-error`} className="mt-1.5 text-xs text-red-400">{error}</p>}
    </div>
  );
}

/** A group of checkboxes or radios inside a fieldset with a legend. */
export function ChoiceGroup({ legend, name, type = "checkbox", options, value, onChange, error, optional, columns = "sm:grid-cols-2", className = "" }) {
  const errorId = `${name}-group-error`;
  const selected = (v) => (type === "checkbox" ? value.includes(v) : value === v);
  const toggle = (v) => onChange(type === "checkbox" ? (value.includes(v) ? value.filter((x) => x !== v) : [...value, v]) : v);
  return (
    <fieldset className={className} aria-describedby={error ? errorId : undefined}>
      <legend className="text-sm text-gray-200 mb-2">
        {legend}
        {optional && <span className="text-gray-400"> (optional)</span>}
      </legend>
      <div className={`grid gap-2 ${columns}`}>
        {options.map((o) => {
          const v = typeof o === "string" ? o : o.value;
          const l = typeof o === "string" ? o : o.label;
          return (
            <label
              key={v}
              className={`flex min-h-11 items-center gap-3 rounded-xl border px-4 py-2.5 text-sm cursor-pointer transition-colors focus-within:ring-2 focus-within:ring-brand/50 ${
                selected(v) ? "border-brand/60 bg-brand/10 text-white" : "border-white/15 text-gray-300 hover:border-white/30"
              }`}
            >
              <input type={type} name={name} value={v} checked={selected(v)} onChange={() => toggle(v)} className="h-4 w-4 accent-[#22c55e]" />
              <span>{l}</span>
            </label>
          );
        })}
      </div>
      {error && <p id={errorId} className="mt-1.5 text-xs text-red-400">{error}</p>}
    </fieldset>
  );
}
