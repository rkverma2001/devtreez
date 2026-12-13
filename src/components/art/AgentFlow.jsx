import { useId } from "react";

// Animated diagram of an AI agent: messages come in, the agent uses your tools, and a person
// approves anything sensitive. Original artwork; colours from the --art-* tokens.
const INPUTS = [
  { y: 60, label: "Email", c: "--art-b" },
  { y: 130, label: "Website chat", c: "--art-a" },
  { y: 200, label: "WhatsApp", c: "--art-c" },
  { y: 270, label: "Web form", c: "--art-d" },
];
const OUTPUTS = [
  { y: 70, label: "CRM updated", c: "--art-a" },
  { y: 150, label: "Meeting booked", c: "--art-b" },
  { y: 230, label: "Human review", c: "--art-c" },
];

export default function AgentFlow({ className = "" }) {
  const id = `af${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  return (
    <figure className={`art ${className}`}>
      <svg viewBox="0 0 560 340" role="img" aria-labelledby={`${id}-t`} focusable="false">
        <title id={`${id}-t`}>Diagram: email, chat, WhatsApp and form messages flow into an AI agent, which updates the CRM, books meetings and sends sensitive cases to a person for review.</title>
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
        <rect width="560" height="340" rx="28" fill={`url(#${id}-bg)`} stroke="var(--art-line)" />
        <circle className="glow" cx="280" cy="170" r="150" fill={`url(#${id}-glow)`} />

        <g fill="none" strokeWidth="1.6">
          {INPUTS.map((n) => (
            <path key={n.label} className="dash" d={`M140 ${n.y} C 200 ${n.y}, 210 170, 244 170`} stroke={`var(${n.c})`} strokeOpacity="0.85" />
          ))}
          {OUTPUTS.map((n) => (
            <path key={n.label} className="dash" d={`M316 170 C 350 170, 360 ${n.y}, 412 ${n.y}`} stroke={`var(${n.c})`} strokeOpacity="0.85" />
          ))}
        </g>

        {INPUTS.map((n, i) => (
          <g key={n.label} className={i % 2 ? "float" : "float-alt"}>
            <rect x="24" y={n.y - 17} width="118" height="34" rx="17" fill="var(--art-panel-2)" stroke="var(--art-line)" />
            <circle cx="44" cy={n.y} r="6" fill={`var(${n.c})`} />
            <text x="58" y={n.y + 4.5} fontSize="12.5" fontWeight="600" fill="currentColor" className="text-gray-200">{n.label}</text>
          </g>
        ))}

        {OUTPUTS.map((n, i) => (
          <g key={n.label} className={i % 2 ? "float-alt" : "float"}>
            <rect x="410" y={n.y - 19} width="128" height="38" rx="12" fill="var(--art-panel-2)" stroke="var(--art-line)" />
            <circle cx="430" cy={n.y} r="8" fill={`var(${n.c})`} opacity="0.9" />
            <path d={`M426 ${n.y} l3 3 l5 -6`} stroke="#fff" strokeWidth="1.8" fill="none" strokeLinecap="round" />
            <text x="445" y={n.y + 4.5} fontSize="12.5" fontWeight="600" fill="currentColor" className="text-gray-200">{n.label}</text>
          </g>
        ))}

        <g className="spin">
          <circle cx="280" cy="170" r="62" fill="none" stroke="var(--art-b)" strokeOpacity="0.45" strokeDasharray="2 8" strokeWidth="2" />
        </g>
        <g className="spin-rev">
          <circle cx="280" cy="170" r="50" fill="none" stroke="var(--art-c)" strokeOpacity="0.4" strokeDasharray="14 10" strokeWidth="1.4" />
          <circle cx="330" cy="170" r="4" fill="var(--art-c)" />
        </g>
        <circle cx="280" cy="170" r="38" fill={`url(#${id}-core)`} />
        <circle cx="268" cy="157" r="12" fill="#fff" opacity="0.3" />
        <text x="280" y="167" textAnchor="middle" fontSize="13" fontWeight="800" fill="#fff">AI</text>
        <text x="280" y="182" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="#fff" opacity="0.85">agent</text>
        <text x="280" y="246" textAnchor="middle" fontSize="11" fill="currentColor" className="text-gray-400">Grounded in your content · logged · reviewable</text>
      </svg>
    </figure>
  );
}
