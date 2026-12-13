import { useMemo, useState } from "react";
import { BellRing, CalendarCheck, Clock } from "lucide-react";
import DemoFrame from "./DemoFrame";
import { useIsClient } from "../../lib/useIsClient";

// A time-zone-aware booking flow with a SIMULATED calendar: availability is generated in the
// browser and is not anyone's real schedule.
const SERVICES = [
  { id: "consult", name: "Initial consultation", minutes: 30 },
  { id: "demo", name: "Product demo", minutes: 45 },
  { id: "support", name: "Support session", minutes: 20 },
];
const BUSINESS_TZ = "Asia/Kolkata";

const visitorTz = () => {
  try {
    return Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC";
  } catch {
    return "UTC";
  }
};

function nextWeekdays(count) {
  const out = [];
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  while (out.length < count) {
    d.setDate(d.getDate() + 1);
    if (d.getDay() !== 0 && d.getDay() !== 6) out.push(new Date(d));
  }
  return out;
}

// Deterministic pseudo-availability per day: 10:00–17:00 IST in 30-minute steps, some taken.
function slotsFor(day) {
  const slots = [];
  for (let m = 10 * 60; m < 17 * 60; m += 30) {
    // 10:00 IST = 04:30 UTC
    const utc = new Date(Date.UTC(day.getFullYear(), day.getMonth(), day.getDate(), 0, 0) + (m - 330) * 60000);
    const taken = (day.getDate() * 7 + m / 30) % 4 === 0;
    slots.push({ utc, taken });
  }
  return slots;
}

const fmt = (date, tz, opts) => new Intl.DateTimeFormat("en-GB", { timeZone: tz, ...opts }).format(date);

export default function AppointmentDemo() {
  const client = useIsClient();
  return client ? <AppointmentPicker /> : <DemoFrame title="AI Appointment Booking · pick a time"><p className="text-sm text-gray-400">Loading calendar…</p></DemoFrame>;
}

function AppointmentPicker() {
  const tz = useMemo(() => visitorTz(), []);
  const days = useMemo(() => nextWeekdays(5), []);
  const [service, setService] = useState(SERVICES[0].id);
  const [dayIndex, setDayIndex] = useState(0);
  const [slot, setSlot] = useState(null);
  const [booked, setBooked] = useState(null);
  const slots = useMemo(() => slotsFor(days[dayIndex]), [days, dayIndex]);
  const svc = SERVICES.find((s) => s.id === service);

  if (booked) {
    return (
      <DemoFrame title="AI Appointment Booking · confirmation" note="Concept demonstration · simulated calendar, not real availability">
        <div className="text-center py-6" role="status">
          <CalendarCheck className="mx-auto h-12 w-12 text-brand" aria-hidden="true" />
          <p className="mt-4 font-display text-xl font-semibold">{booked.service} booked</p>
          <p className="mt-2 text-gray-300">
            {fmt(booked.utc, tz, { weekday: "long", day: "numeric", month: "long", hour: "2-digit", minute: "2-digit" })} your time ({tz})
          </p>
          <p className="text-sm text-gray-400">= {fmt(booked.utc, BUSINESS_TZ, { hour: "2-digit", minute: "2-digit" })} in India (IST)</p>
          <ul className="mt-6 inline-block text-left text-sm text-gray-300 space-y-1.5">
            <li className="flex items-center gap-2"><BellRing size={14} className="text-brand" aria-hidden="true" /> Confirmation email with calendar invite</li>
            <li className="flex items-center gap-2"><BellRing size={14} className="text-brand" aria-hidden="true" /> WhatsApp reminder 24 hours before</li>
            <li className="flex items-center gap-2"><BellRing size={14} className="text-brand" aria-hidden="true" /> AI summary of your answers sent to the host</li>
          </ul>
          <div>
            <button type="button" onClick={() => { setBooked(null); setSlot(null); }} className="mt-6 min-h-11 rounded-full border border-white/15 px-5 text-sm cursor-pointer hover:border-brand/60">
              Book another
            </button>
          </div>
        </div>
      </DemoFrame>
    );
  }

  return (
    <DemoFrame title="AI Appointment Booking · pick a time" note="Concept demonstration · simulated calendar, not real availability">
      <fieldset>
        <legend className="text-xs font-semibold uppercase tracking-wider text-gray-400">Service</legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {SERVICES.map((s) => (
            <button key={s.id} type="button" aria-pressed={service === s.id} onClick={() => setService(s.id)}
              className={`min-h-10 rounded-full border px-4 text-sm cursor-pointer ${service === s.id ? "border-brand bg-brand/10 text-white" : "border-white/15 text-gray-300"}`}>
              {s.name} · {s.minutes} min
            </button>
          ))}
        </div>
      </fieldset>
      <fieldset className="mt-5">
        <legend className="text-xs font-semibold uppercase tracking-wider text-gray-400">Day</legend>
        <div className="mt-2 grid grid-cols-5 gap-2">
          {days.map((d, i) => (
            <button key={d.toISOString()} type="button" aria-pressed={dayIndex === i} onClick={() => { setDayIndex(i); setSlot(null); }}
              className={`min-h-14 rounded-2xl border text-xs cursor-pointer ${dayIndex === i ? "border-brand bg-brand/10 text-white" : "border-white/15 text-gray-300"}`}>
              <span className="block font-semibold">{fmt(d, tz, { weekday: "short" })}</span>
              {fmt(d, tz, { day: "numeric", month: "short" })}
            </button>
          ))}
        </div>
      </fieldset>
      <fieldset className="mt-5">
        <legend className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-gray-400">
          <Clock size={13} aria-hidden="true" /> Times shown in your time zone ({tz})
        </legend>
        <div className="mt-2 grid grid-cols-3 sm:grid-cols-5 gap-2">
          {slots.map((s) => (
            <button key={s.utc.toISOString()} type="button" disabled={s.taken} aria-pressed={slot?.getTime?.() === s.utc.getTime()}
              onClick={() => setSlot(s.utc)}
              className={`min-h-10 rounded-xl border text-sm cursor-pointer disabled:cursor-not-allowed disabled:opacity-40 disabled:line-through ${slot?.getTime?.() === s.utc.getTime() ? "border-brand bg-brand text-on-brand" : "border-white/15 text-gray-200"}`}>
              {fmt(s.utc, tz, { hour: "2-digit", minute: "2-digit" })}
              <span className="sr-only">{s.taken ? " (unavailable)" : ""}</span>
            </button>
          ))}
        </div>
      </fieldset>
      <button type="button" disabled={!slot} onClick={() => setBooked({ utc: slot, service: svc.name })}
        className="mt-6 w-full min-h-12 rounded-full bg-brand font-semibold text-on-brand cursor-pointer disabled:opacity-50 disabled:cursor-default">
        {slot ? `Confirm ${fmt(slot, tz, { weekday: "short", hour: "2-digit", minute: "2-digit" })}` : "Choose a time"}
      </button>
    </DemoFrame>
  );
}
