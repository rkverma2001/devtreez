import { useEffect, useState, useSyncExternalStore } from "react";
import { Link } from "react-router-dom";
import { GA_ID, getConsent, OPEN_CONSENT_EVENT, setConsent } from "../../lib/analytics";

const subscribe = (onChange) => {
  window.addEventListener("dtz-consent-change", onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener("dtz-consent-change", onChange);
    window.removeEventListener("storage", onChange);
  };
};

/** Analytics consent. Nothing is loaded or sent to Google Analytics until the visitor accepts. */
export default function ConsentBanner() {
  // The pre-rendered HTML never contains the banner ("ssr" snapshot); it appears after hydration.
  const consent = useSyncExternalStore(subscribe, getConsent, () => "ssr");
  const [reopened, setReopened] = useState(false);

  useEffect(() => {
    const reopen = () => setReopened(true);
    window.addEventListener(OPEN_CONSENT_EVENT, reopen);
    return () => window.removeEventListener(OPEN_CONSENT_EVENT, reopen);
  }, []);

  if (!GA_ID || !(consent === null || reopened)) return null;

  const choose = (value) => {
    setConsent(value);
    setReopened(false);
  };

  return (
    <section
      aria-label="Cookie preferences"
      className="fixed inset-x-3 bottom-3 z-[70] mx-auto max-w-3xl rounded-3xl border border-white/15 bg-ink/95 p-4 sm:p-6 shadow-2xl backdrop-blur-xl"
    >
      <p className="text-xs sm:text-sm text-gray-200 leading-relaxed">
        We’d like to use Google Analytics cookies to understand which pages help visitors. We never send your name, email,
        phone number or messages to analytics. See our <Link to="/cookies" className="text-brand underline underline-offset-2">cookie policy</Link>.
      </p>
      <div className="mt-3 sm:mt-4 flex flex-wrap gap-3">
        <button type="button" onClick={() => choose("granted")} className="min-h-11 rounded-full bg-brand px-6 text-sm font-semibold text-on-brand hover:bg-volt cursor-pointer">
          Accept analytics
        </button>
        <button type="button" onClick={() => choose("denied")} className="min-h-11 rounded-full border border-white/20 px-6 text-sm font-semibold text-gray-200 hover:border-white/40 cursor-pointer">
          Decline
        </button>
      </div>
    </section>
  );
}
