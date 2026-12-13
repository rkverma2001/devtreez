import { useCallback, useEffect, useMemo, useState } from "react";
import { LogOut, RefreshCw, Save, ShieldCheck } from "lucide-react";
import { getDb } from "../lib/firebaseApp";
import { sanitiseSiteConfig } from "../lib/siteConfig";
import { tiers as defaultTiers } from "../data/globalServices";
import { plans as defaultPlans } from "../data/plans";
import { CURRENCIES } from "../lib/currency/currencies";

// Protected admin console. Access is enforced by firestore.rules (admin email allow-list with a
// verified Google sign-in); this page only provides the interface.
const STATUSES = ["new", "contacted", "qualified", "proposal", "won", "lost", "spam"];
const input = "min-h-11 w-full rounded-xl border border-white/15 bg-white/5 px-3 text-sm text-white focus:border-brand focus:outline-none";

async function firebase() {
  const [{ getApps, initializeApp }, auth, fs] = await Promise.all([import("firebase/app"), import("firebase/auth"), import("firebase/firestore/lite")]);
  const db = await getDb();
  const app = getApps()[0] ?? initializeApp({});
  return { auth, fs, db, authInstance: auth.getAuth(app) };
}

function useFirebaseUser() {
  const [state, setState] = useState({ user: null, ready: false, fb: null });
  useEffect(() => {
    let unsub = () => {};
    firebase().then((fb) => {
      unsub = fb.auth.onAuthStateChanged(fb.authInstance, (user) => setState({ user, ready: true, fb }));
    });
    return () => unsub();
  }, []);
  return state;
}

const fmtDate = (ts) => (ts?.toDate ? ts.toDate().toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short" }) : "");

function Leads({ fb, user }) {
  const [leads, setLeads] = useState([]);
  const [filter, setFilter] = useState("");
  const [selected, setSelected] = useState(null);
  const [note, setNote] = useState("");
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    try {
      const { collection, getDocs, limit, orderBy, query } = fb.fs;
      const snap = await getDocs(query(collection(fb.db, "leads"), orderBy("createdAt", "desc"), limit(200)));
      setLeads(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
      setError("");
    } catch (e) {
      setError(e.code === "permission-denied" ? "This account isn’t authorised to view leads." : e.message);
    }
  }, [fb]);

  useEffect(() => {
    // State is only set after the async request resolves.
    load(); // eslint-disable-line react-hooks/set-state-in-effect
  }, [load]);

  const update = async (lead, changes) => {
    setError("");
    try {
      const { doc, updateDoc, serverTimestamp, arrayUnion } = fb.fs;
      const payload = { ...changes, updatedAt: serverTimestamp(), updatedBy: user.email };
      if (changes.note) {
        delete payload.note;
        payload.notes = arrayUnion({ text: changes.note, by: user.email, at: new Date().toISOString() });
      }
      if (!payload.status) payload.status = lead.status;
      await updateDoc(doc(fb.db, "leads", lead.id), payload);
      setNote("");
      await load();
    } catch (e) {
      setError(e.message);
    }
  };

  const visible = leads.filter((l) => !filter || l.status === filter);
  const active = leads.find((l) => l.id === selected);
  const fields = active
    ? [
        ["Received", fmtDate(active.createdAt)], ["Email", active.email], ["Phone", active.phone], ["Company", active.company],
        ["Country", active.country], ["Website", active.websiteUrl], ["Service", active.service], ["Budget", active.budget],
        ["Timeline", active.timeline], ["Time zone", active.timezone], ["Preferred times", active.preferredTimes],
        ["Contact by", active.preferredReply], ["Message", active.message], ["Form", `${active.source ?? ""} ${active.page ?? ""}`],
        ["Campaign", [active.attribution?.utm_source, active.attribution?.utm_medium, active.attribution?.utm_campaign].filter(Boolean).join(" / ")],
      ].filter(([, v]) => v)
    : [];

  return (
    <section aria-labelledby="leads-heading">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 id="leads-heading" className="font-display text-2xl font-semibold">Leads ({visible.length})</h2>
        <div className="flex gap-2">
          <label className="sr-only" htmlFor="lead-filter">Filter by status</label>
          <select id="lead-filter" value={filter} onChange={(e) => setFilter(e.target.value)} className={input}>
            <option value="" className="bg-ink">All statuses</option>
            {STATUSES.map((s) => <option key={s} value={s} className="bg-ink">{s}</option>)}
          </select>
          <button type="button" onClick={load} className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/15 cursor-pointer" aria-label="Refresh leads">
            <RefreshCw size={16} aria-hidden="true" />
          </button>
        </div>
      </div>
      {error && <p role="alert" className="mt-4 text-sm text-red-400">{error}</p>}
      <div className="mt-5 grid gap-5 lg:grid-cols-[1.3fr_1fr]">
        <div className="overflow-x-auto rounded-2xl border border-white/10">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead className="bg-white/[0.04] text-gray-400">
              <tr><th className="px-3 py-2">Received</th><th className="px-3 py-2">Name</th><th className="px-3 py-2">Country</th><th className="px-3 py-2">Service</th><th className="px-3 py-2">Status</th></tr>
            </thead>
            <tbody>
              {visible.map((l) => (
                <tr key={l.id} onClick={() => setSelected(l.id)} className={`cursor-pointer border-t border-white/5 hover:bg-white/5 ${l.id === selected ? "bg-brand/10" : ""}`}>
                  <td className="px-3 py-2 whitespace-nowrap">{fmtDate(l.createdAt)}</td>
                  <td className="px-3 py-2"><button type="button" className="text-left hover:text-brand cursor-pointer" onClick={() => setSelected(l.id)}>{l.name}</button></td>
                  <td className="px-3 py-2">{l.country ?? ""}</td>
                  <td className="px-3 py-2">{l.service ?? l.source}</td>
                  <td className="px-3 py-2">{l.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {active && (
          <div className="rounded-2xl border border-white/10 p-5">
            <p className="font-display text-lg font-semibold">{active.name}</p>
            <dl className="mt-4 grid grid-cols-[max-content_1fr] gap-x-4 gap-y-2 text-sm">
              {fields.map(([k, v]) => (
                <div key={k} className="contents"><dt className="text-gray-400">{k}</dt><dd className="whitespace-pre-wrap break-words">{v}</dd></div>
              ))}
            </dl>
            <div className="mt-5 flex flex-wrap items-end gap-2">
              <label className="text-sm text-gray-300">
                Status
                <select value={active.status} onChange={(e) => update(active, { status: e.target.value })} className={`${input} mt-1`}>
                  {STATUSES.map((s) => <option key={s} value={s} className="bg-ink">{s}</option>)}
                </select>
              </label>
            </div>
            <form className="mt-4 flex gap-2" onSubmit={(e) => { e.preventDefault(); if (note.trim()) update(active, { note: note.trim() }); }}>
              <label className="sr-only" htmlFor="lead-note">Add a note</label>
              <input id="lead-note" value={note} onChange={(e) => setNote(e.target.value)} placeholder="Add a note" maxLength={1000} className={input} />
              <button type="submit" className="min-h-11 rounded-full bg-brand px-4 text-sm font-semibold text-on-brand cursor-pointer">Save</button>
            </form>
            {(active.notes ?? []).length > 0 && (
              <ul className="mt-4 space-y-2 text-sm">
                {[...active.notes].reverse().map((n, i) => (
                  <li key={i} className="rounded-xl border border-white/10 p-3">{n.text}<span className="block text-xs text-gray-400">{n.by} · {n.at?.slice(0, 16).replace("T", " ")}</span></li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>
    </section>
  );
}

function PricingConfig({ fb, user }) {
  const [tierPrices, setTierPrices] = useState(() => Object.fromEntries(Object.entries(defaultTiers).map(([id, t]) => [id, String(t.basePrice)])));
  const [planPrices, setPlanPrices] = useState(() => Object.fromEntries(defaultPlans.map((p) => [p.id, { monthlyPrice: p.monthlyPrice, annualPrice: p.annualPrice ?? "" }])));
  const [currencyDefault, setCurrencyDefault] = useState("USD");
  const [supported, setSupported] = useState(CURRENCIES.map((c) => c.code));
  const [message, setMessage] = useState("");

  useEffect(() => {
    const { doc, getDoc } = fb.fs;
    getDoc(doc(fb.db, "config", "site")).then((snap) => {
      if (!snap.exists()) return;
      const c = sanitiseSiteConfig(snap.data());
      setTierPrices((p) => ({ ...p, ...Object.fromEntries(Object.entries(c.tiers).map(([id, t]) => [id, String(t.basePrice)])) }));
      setPlanPrices((p) => {
        const next = { ...p };
        for (const [id, v] of Object.entries(c.plans)) next[id] = { ...next[id], ...v };
        return next;
      });
      if (c.currency?.default) setCurrencyDefault(c.currency.default);
      if (c.currency?.supported) setSupported(c.currency.supported);
    });
  }, [fb]);

  const indiaText = /^(from )?₹[\d,]+$/i;
  const invalid = useMemo(() => {
    const bad = [];
    for (const [id, v] of Object.entries(tierPrices)) if (!(Number(v) > 0 && Number(v) < 1_000_000)) bad.push(defaultTiers[id].name);
    for (const [id, v] of Object.entries(planPrices)) {
      if (!indiaText.test(v.monthlyPrice)) bad.push(`${id} monthly`);
      if (v.annualPrice && !indiaText.test(v.annualPrice)) bad.push(`${id} annual`);
    }
    return bad;
  }, [tierPrices, planPrices]); // eslint-disable-line react-hooks/exhaustive-deps

  const save = async (e) => {
    e.preventDefault();
    setMessage("");
    if (invalid.length) return setMessage(`Fix these values first: ${invalid.join(", ")}`);
    const { doc, setDoc, serverTimestamp } = fb.fs;
    const plansOut = Object.fromEntries(
      Object.entries(planPrices).map(([id, v]) => [id, { monthlyPrice: v.monthlyPrice.trim(), ...(v.annualPrice ? { annualPrice: v.annualPrice.trim() } : {}) }])
    );
    try {
      await setDoc(doc(fb.db, "config", "site"), {
        global: { tiers: Object.fromEntries(Object.entries(tierPrices).map(([id, v]) => [id, { basePrice: Math.round(Number(v)) }])) },
        india: { plans: plansOut },
        currency: { default: currencyDefault, supported: [...new Set(["USD", ...supported])] },
        updatedAt: serverTimestamp(),
        updatedBy: user.email,
      });
      setMessage("Saved. Visitors see the new prices on their next page load.");
    } catch (err) {
      setMessage(err.code === "permission-denied" ? "This account isn’t authorised to change pricing." : err.message);
    }
  };

  return (
    <section aria-labelledby="pricing-heading">
      <h2 id="pricing-heading" className="font-display text-2xl font-semibold">Pricing and currency</h2>
      <p className="mt-2 text-sm text-gray-400">Global prices are canonical USD starting prices. India prices are INR text such as “₹4,999” or “from ₹30,000”.</p>
      <form onSubmit={save} className="mt-5 space-y-8">
        <fieldset>
          <legend className="font-semibold">Global services (USD)</legend>
          <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {Object.entries(defaultTiers).map(([id, t]) => (
              <label key={id} className="text-sm text-gray-300">
                {t.name}{t.unit ? ` (${t.unit})` : ""}
                <input inputMode="numeric" value={tierPrices[id]} onChange={(e) => setTierPrices((p) => ({ ...p, [id]: e.target.value }))} className={`${input} mt-1`} />
              </label>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend className="font-semibold">Devtreez India plans (INR)</legend>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            {defaultPlans.map((p) => (
              <div key={p.id} className="grid grid-cols-2 gap-2">
                <label className="text-sm text-gray-300">{p.name} monthly
                  <input value={planPrices[p.id].monthlyPrice} onChange={(e) => setPlanPrices((s) => ({ ...s, [p.id]: { ...s[p.id], monthlyPrice: e.target.value } }))} className={`${input} mt-1`} />
                </label>
                <label className="text-sm text-gray-300">{p.name} annual
                  <input value={planPrices[p.id].annualPrice} onChange={(e) => setPlanPrices((s) => ({ ...s, [p.id]: { ...s[p.id], annualPrice: e.target.value } }))} className={`${input} mt-1`} placeholder="Quoted" />
                </label>
              </div>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend className="font-semibold">Currency display</legend>
          <label className="mt-3 block max-w-xs text-sm text-gray-300">Default display currency
            <select value={currencyDefault} onChange={(e) => setCurrencyDefault(e.target.value)} className={`${input} mt-1`}>
              {CURRENCIES.map((c) => <option key={c.code} value={c.code} className="bg-ink">{c.code} – {c.name}</option>)}
            </select>
          </label>
          <div className="mt-3 flex flex-wrap gap-2">
            {CURRENCIES.map((c) => (
              <label key={c.code} className="inline-flex min-h-10 items-center gap-2 rounded-full border border-white/15 px-3 text-sm">
                <input type="checkbox" disabled={c.code === "USD"} checked={supported.includes(c.code)} onChange={(e) => setSupported((s) => (e.target.checked ? [...s, c.code] : s.filter((x) => x !== c.code)))} />
                {c.code}
              </label>
            ))}
          </div>
        </fieldset>
        {message && <p role="status" className="text-sm text-gray-200">{message}</p>}
        <button type="submit" className="inline-flex min-h-11 items-center gap-2 rounded-full bg-brand px-6 font-semibold text-on-brand cursor-pointer">
          <Save size={16} aria-hidden="true" /> Save configuration
        </button>
      </form>
    </section>
  );
}

export default function AdminPage() {
  const { user, ready, fb } = useFirebaseUser();
  const [tab, setTab] = useState("leads");
  const [error, setError] = useState("");

  const signIn = async () => {
    setError("");
    try {
      await fb.auth.signInWithPopup(fb.authInstance, new fb.auth.GoogleAuthProvider());
    } catch (e) {
      setError(e.code === "auth/operation-not-allowed" ? "Google sign-in isn’t enabled for this project yet (Firebase console → Authentication)." : e.message);
    }
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20">
      <h1 className="flex items-center gap-2 font-display text-3xl font-bold">
        <ShieldCheck className="text-brand" aria-hidden="true" /> Devtreez admin
      </h1>
      {!ready ? (
        <p className="mt-6 text-gray-400">Loading…</p>
      ) : !user ? (
        <div className="mt-8 max-w-md rounded-3xl border border-white/10 bg-surface p-7">
          <p className="text-gray-300">Sign in with an authorised Google account to manage leads and pricing.</p>
          <button type="button" onClick={signIn} className="mt-5 min-h-11 rounded-full bg-brand px-6 font-semibold text-on-brand cursor-pointer">Sign in with Google</button>
          {error && <p role="alert" className="mt-4 text-sm text-red-400">{error}</p>}
        </div>
      ) : (
        <>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
            <div role="tablist" aria-label="Admin sections" className="inline-flex rounded-full border border-white/15 p-1">
              {[["leads", "Leads"], ["pricing", "Pricing & currency"]].map(([id, label]) => (
                <button key={id} role="tab" type="button" aria-selected={tab === id} onClick={() => setTab(id)}
                  className={`min-h-10 rounded-full px-4 text-sm font-semibold cursor-pointer ${tab === id ? "bg-brand text-on-brand" : "text-gray-300"}`}>
                  {label}
                </button>
              ))}
            </div>
            <p className="flex items-center gap-3 text-sm text-gray-400">
              {user.email}
              <button type="button" onClick={() => fb.auth.signOut(fb.authInstance)} className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-white/15 px-3 cursor-pointer">
                <LogOut size={14} aria-hidden="true" /> Sign out
              </button>
            </p>
          </div>
          <div className="mt-8">{tab === "leads" ? <Leads fb={fb} user={user} /> : <PricingConfig fb={fb} user={user} />}</div>
        </>
      )}
    </section>
  );
}
