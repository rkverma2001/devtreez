import { useId } from "react";

// Animated diagram of an AI agent: messages come in, the agent uses your tools, and a person
// approves anything sensitive. Original artwork; colours from the --art-* tokens.
// Two layouts: a wide one (tablet and up) and a stacked one for phones, so the labels always
// stay at a readable size instead of the whole picture shrinking.
const INPUTS = [
  { label: "Email", c: "--art-b" },
  { label: "Website chat", c: "--art-a" },
  { label: "WhatsApp", c: "--art-c" },
  { label: "Web form", c: "--art-d" },
];
const OUTPUTS = [
  { label: "CRM updated", c: "--art-a" },
  { label: "Meeting booked", c: "--art-b" },
  { label: "Human review", c: "--art-c" },
];
const LABEL = "Diagram: email, chat, WhatsApp and form messages flow into an AI agent, which updates the CRM, books meetings and sends sensitive cases to a person for review.";

function Defs({ id }) {
  return (
    <defs>
      <linearGradient id={`${id}-bg`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" style={{ stopColor: "var(--art-bg1)" }} />
        <stop offset="1" style={{ stopColor: "var(--art-bg2)" }} />
      </linearGradient>
      <radialGradient id={`${id}-glow`} cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" style={{ stopColor: "var(--art-a)", stopOpacity: 0.85 }} />
        <stop offset="1" style={{ stopColor: "var(--art-a)", stopOpacity: 0 }} />
      </radialGradient>
      <linearGradient id={`${id}-core`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" style={{ stopColor: "var(--art-a)" }} />
        <stop offset="1" style={{ stopColor: "var(--art-b)" }} />
      </linearGradient>
    </defs>
  );
}

function InputPill({ x, y, w, n, cls }) {
  return (
    <g className={cls}>
      <rect x={x} y={y - 18} width={w} height="36" rx="18" fill="var(--art-panel-2)" stroke="var(--art-line)" />
      <circle cx={x + 20} cy={y} r="6" fill={`var(${n.c})`} />
      <text x={x + 34} y={y + 4.5} fontSize="13" fontWeight="600" fill="currentColor" className="text-gray-200">{n.label}</text>
    </g>
  );
}

function OutputPill({ x, y, w, n, cls }) {
  return (
    <g className={cls}>
      <rect x={x} y={y - 20} width={w} height="40" rx="13" fill="var(--art-panel-2)" stroke="var(--art-line)" />
      <circle cx={x + 21} cy={y} r="9" fill={`var(${n.c})`} opacity="0.9" />
      <path d={`M${x + 16.5} ${y} l3 3.2 l5.5 -6.4`} stroke="#fff" strokeWidth="1.9" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <text x={x + 38} y={y + 4.5} fontSize="13" fontWeight="600" fill="currentColor" className="text-gray-200">{n.label}</text>
    </g>
  );
}

function Core({ id, cx, cy }) {
  return (
    <>
      <g className="spin">
        <circle cx={cx} cy={cy} r="62" fill="none" stroke="var(--art-b)" strokeOpacity="0.45" strokeDasharray="2 8" strokeWidth="2" />
      </g>
      <g className="spin-rev">
        <circle cx={cx} cy={cy} r="50" fill="none" stroke="var(--art-c)" strokeOpacity="0.4" strokeDasharray="14 10" strokeWidth="1.4" />
        <circle cx={cx + 50} cy={cy} r="4" fill="var(--art-c)" />
      </g>
      <circle cx={cx} cy={cy} r="38" fill={`url(#${id}-core)`} />
      <circle cx={cx - 12} cy={cy - 13} r="12" fill="#fff" opacity="0.3" />
      <text x={cx} y={cy - 2} textAnchor="middle" fontSize="15" fontWeight="800" fill="#fff">AI</text>
      <text x={cx} y={cy + 13} textAnchor="middle" fontSize="10" fontWeight="600" fill="#fff" opacity="0.9">agent</text>
    </>
  );
}

// Wide layout: inputs on the left, agent in the middle, results on the right.
function Wide({ id }) {
  const cx = 330, cy = 165;
  const inY = [55, 125, 195, 265];
  const outY = [70, 165, 260];
  return (
    <svg viewBox="0 0 660 340" role="img" aria-label={LABEL} focusable="false" className="hidden sm:block">
      <Defs id={id} />
      <rect width="660" height="340" rx="28" fill={`url(#${id}-bg)`} stroke="var(--art-line)" />
      <circle className="glow" cx={cx} cy={cy} r="150" fill={`url(#${id}-glow)`} />
      <g fill="none" strokeWidth="1.6">
        {INPUTS.map((n, i) => <path key={n.label} className="dash" d={`M172 ${inY[i]} C 230 ${inY[i]}, 250 ${cy}, ${cx - 64} ${cy}`} stroke={`var(${n.c})`} strokeOpacity="0.85" />)}
        {OUTPUTS.map((n, i) => <path key={n.label} className="dash" d={`M${cx + 64} ${cy} C 420 ${cy}, 430 ${outY[i]}, 478 ${outY[i]}`} stroke={`var(${n.c})`} strokeOpacity="0.85" />)}
      </g>
      {INPUTS.map((n, i) => <InputPill key={n.label} x={24} y={inY[i]} w={148} n={n} cls={i % 2 ? "float" : "float-alt"} />)}
      {OUTPUTS.map((n, i) => <OutputPill key={n.label} x={478} y={outY[i]} w={160} n={n} cls={i % 2 ? "float-alt" : "float"} />)}
      <Core id={id} cx={cx} cy={cy} />
      <text x={cx} y="316" textAnchor="middle" fontSize="11.5" fill="currentColor" className="text-gray-400">Grounded in your content · logged · reviewable</text>
    </svg>
  );
}

// Phone layout: inputs in a 2×2 grid on top, the agent, then results stacked below.
// Connectors run through the gaps between boxes, never across them.
function Stacked({ id }) {
  const cx = 170, cy = 240;
  const ins = [[12, 40], [178, 40], [12, 92], [178, 92]];
  const outY = [388, 450, 512];
  const spine = 46;
  return (
    <svg viewBox="0 0 340 600" role="img" aria-label={LABEL} focusable="false" className="sm:hidden">
      <Defs id={id} />
      <rect width="340" height="600" rx="24" fill={`url(#${id}-bg)`} stroke="var(--art-line)" />
      <circle className="glow" cx={cx} cy={cy} r="130" fill={`url(#${id}-glow)`} />
      <g fill="none" strokeWidth="1.6">
        {/* top row: from the inner end of each box down the centre gap */}
        <path className="dash" d={`M162 40 C 166 40, 166 60, 166 92 L 166 ${cy - 70}`} stroke={`var(${INPUTS[0].c})`} strokeOpacity="0.85" />
        <path className="dash" d={`M178 40 C 174 40, 174 60, 174 92 L 174 ${cy - 70}`} stroke={`var(${INPUTS[1].c})`} strokeOpacity="0.85" />
        {/* bottom row: from the bottom of each box into the agent */}
        <path className="dash" d={`M87 110 C 87 150, 150 150, ${cx - 30} ${cy - 52}`} stroke={`var(${INPUTS[2].c})`} strokeOpacity="0.85" />
        <path className="dash" d={`M253 110 C 253 150, 190 150, ${cx + 30} ${cy - 52}`} stroke={`var(${INPUTS[3].c})`} strokeOpacity="0.85" />
        {/* results: a spine down the left edge with a short branch into each box */}
        <path className="dash" d={`M${cx - 40} ${cy + 46} C ${spine + 20} ${cy + 80}, ${spine} ${cy + 100}, ${spine} ${outY[0]} L ${spine} ${outY[2]}`} stroke="var(--art-a)" strokeOpacity="0.7" />
        {OUTPUTS.map((n, i) => <path key={n.label} d={`M${spine} ${outY[i]} H 70`} stroke={`var(${n.c})`} strokeOpacity="0.9" />)}
      </g>
      {OUTPUTS.map((n, i) => <circle key={n.label} cx={spine} cy={outY[i]} r="3.5" fill={`var(${n.c})`} />)}
      {INPUTS.map((n, i) => <InputPill key={n.label} x={ins[i][0]} y={ins[i][1]} w={150} n={n} cls={i % 2 ? "float" : "float-alt"} />)}
      <Core id={id} cx={cx} cy={cy} />
      {OUTPUTS.map((n, i) => <OutputPill key={n.label} x={70} y={outY[i]} w={216} n={n} />)}
      <text x={cx} y="574" textAnchor="middle" fontSize="11.5" fill="currentColor" className="text-gray-400">Grounded in your content · logged · reviewable</text>
    </svg>
  );
}

export default function AgentFlow({ className = "" }) {
  const id = `af${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  return (
    <figure className={`art ${className}`}>
      <Wide id={`${id}w`} />
      <Stacked id={`${id}s`} />
    </figure>
  );
}
