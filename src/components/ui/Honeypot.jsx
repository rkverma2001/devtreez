// Spam trap: hidden from people (and screen readers), but bots tend to fill it in.
// The field is named "website" because the backend checks that name, but it is labelled so that
// browser autofill won't mistake it for the visible website field (which would drop real leads).
export default function Honeypot({ value, onChange }) {
  return (
    <div aria-hidden="true" className="absolute -left-[9999px] w-px h-px overflow-hidden">
      <label>
        Leave this field empty
        <input type="text" name="website" tabIndex={-1} autoComplete="off" data-lpignore="true" data-1p-ignore="true" value={value} onChange={onChange} />
      </label>
    </div>
  );
}
