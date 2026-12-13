import { useId } from "react";

// Original, code-drawn illustrations for each service area. All colours come from the --art-*
// tokens in index.css, so every piece renders in a dark and a light version. Decorative only.

const stop = (color, opacity = 1) => ({ stopColor: `var(${color})`, stopOpacity: opacity });

function Defs({ id }) {
  return (
    <defs>
      <linearGradient id={`${id}-bg`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" style={stop("--art-bg1")} />
        <stop offset="1" style={stop("--art-bg2")} />
      </linearGradient>
      <radialGradient id={`${id}-glow`} cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" style={stop("--art-a", 0.9)} />
        <stop offset="1" style={stop("--art-a", 0)} />
      </radialGradient>
      <radialGradient id={`${id}-glow2`} cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" style={stop("--art-b", 0.8)} />
        <stop offset="1" style={stop("--art-b", 0)} />
      </radialGradient>
      <linearGradient id={`${id}-ab`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" style={stop("--art-a")} />
        <stop offset="1" style={stop("--art-b")} />
      </linearGradient>
      <linearGradient id={`${id}-bd`} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" style={stop("--art-b")} />
        <stop offset="1" style={stop("--art-d")} />
      </linearGradient>
      <linearGradient id={`${id}-ca`} x1="0" y1="1" x2="0" y2="0">
        <stop offset="0" style={stop("--art-a", 0.15)} />
        <stop offset="1" style={stop("--art-c")} />
      </linearGradient>
      <linearGradient id={`${id}-area`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" style={stop("--art-a", 0.45)} />
        <stop offset="1" style={stop("--art-a", 0)} />
      </linearGradient>
      <filter id={`${id}-soft`} x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="10" />
      </filter>
    </defs>
  );
}

// Background: tinted panel, two soft glows and a receding perspective grid.
function Stage({ id, glowX = 280, glowY = 90 }) {
  const lines = [];
  for (let i = 0; i <= 10; i++) lines.push(<line key={`v${i}`} x1={200 + (i - 5) * 18} y1="190" x2={200 + (i - 5) * 70} y2="260" />);
  for (const y of [198, 210, 226, 246]) lines.push(<line key={`h${y}`} x1="0" y1={y} x2="400" y2={y} />);
  return (
    <>
      <rect width="400" height="260" fill={`url(#${id}-bg)`} />
      <circle className="glow" cx={glowX} cy={glowY} r="120" fill={`url(#${id}-glow)`} />
      <circle className="glow" cx={glowX - 190} cy={glowY + 120} r="110" fill={`url(#${id}-glow2)`} />
      <g stroke="var(--art-ink-soft)" strokeWidth="1">{lines}</g>
    </>
  );
}

const panel = { fill: "var(--art-panel)", stroke: "var(--art-line)", strokeWidth: 1 };
const ink = "var(--art-ink)";
const soft = "var(--art-ink-soft)";

function Web({ id }) {
  return (
    <>
      <Stage id={id} />
      <g className="float-alt">
        <rect x="70" y="44" width="230" height="150" rx="12" {...panel} opacity="0.55" />
      </g>
      <g className="float">
        <rect x="96" y="60" width="236" height="160" rx="14" {...panel} style={{ fill: "var(--art-panel-2)" }} />
        <circle cx="112" cy="75" r="3.5" fill="#f87171" />
        <circle cx="124" cy="75" r="3.5" fill="#fbbf24" />
        <circle cx="136" cy="75" r="3.5" fill="var(--art-a)" />
        <rect x="160" y="70" width="110" height="10" rx="5" fill={soft} />
        <line x1="96" y1="88" x2="332" y2="88" stroke="var(--art-line)" />
        <rect x="110" y="100" width="208" height="62" rx="10" fill={`url(#${id}-ab)`} opacity="0.9" />
        <rect x="122" y="114" width="96" height="9" rx="4.5" fill="#fff" opacity="0.9" />
        <rect x="122" y="130" width="64" height="7" rx="3.5" fill="#fff" opacity="0.6" />
        <rect x="122" y="144" width="44" height="11" rx="5.5" fill="#fff" opacity="0.95" />
        <rect x="110" y="172" width="64" height="36" rx="8" fill={soft} />
        <rect x="182" y="172" width="64" height="36" rx="8" fill={soft} />
        <rect x="254" y="172" width="64" height="36" rx="8" fill={soft} />
      </g>
      <g className="float-alt">
        <rect x="300" y="118" width="62" height="108" rx="12" {...panel} style={{ fill: "var(--art-panel-2)" }} />
        <rect x="308" y="132" width="46" height="30" rx="6" fill={`url(#${id}-bd)`} />
        <rect x="308" y="170" width="46" height="6" rx="3" fill={soft} />
        <rect x="308" y="182" width="32" height="6" rx="3" fill={soft} />
        <rect x="308" y="200" width="46" height="14" rx="7" fill="var(--art-a)" opacity="0.85" />
      </g>
      <path className="float" d="M250 150 l0 22 l6 -6 l5 10 l5 -2 l-5 -10 l8 0 z" fill="#fff" stroke="#0f172a" strokeWidth="1.2" />
    </>
  );
}

function Ai({ id }) {
  const nodes = [
    [92, 70], [84, 150], [120, 210], [312, 64], [326, 140], [290, 212],
  ];
  return (
    <>
      <Stage id={id} glowX={200} glowY={128} />
      <g stroke={`url(#${id}-ab)`} strokeWidth="1.4" fill="none" opacity="0.8">
        {nodes.map(([x, y]) => (
          <path key={`${x}-${y}`} className="dash" d={`M${x} ${y} Q ${(x + 200) / 2} ${y < 130 ? y + 40 : y - 40} 200 128`} />
        ))}
      </g>
      {nodes.map(([x, y], i) => (
        <g key={`n${x}`} className={i % 2 ? "float" : "float-alt"}>
          <rect x={x - 26} y={y - 13} width="52" height="26" rx="13" {...panel} style={{ fill: "var(--art-panel-2)" }} />
          <circle cx={x - 13} cy={y} r="5" fill={i % 3 === 0 ? "var(--art-a)" : i % 3 === 1 ? "var(--art-b)" : "var(--art-d)"} />
          <rect x={x - 4} y={y - 3} width="20" height="6" rx="3" fill={soft} />
        </g>
      ))}
      <g className="spin">
        <ellipse cx="200" cy="128" rx="74" ry="28" fill="none" stroke="var(--art-b)" strokeOpacity="0.5" strokeWidth="1.2" transform="rotate(-18 200 128)" />
        <circle cx="129" cy="148" r="4" fill="var(--art-b)" />
      </g>
      <g className="spin-rev">
        <ellipse cx="200" cy="128" rx="64" ry="22" fill="none" stroke="var(--art-c)" strokeOpacity="0.5" strokeWidth="1.2" transform="rotate(28 200 128)" />
        <circle cx="258" cy="156" r="3.5" fill="var(--art-c)" />
      </g>
      <circle cx="200" cy="128" r="60" fill={`url(#${id}-glow)`} className="pulse" />
      <circle cx="200" cy="128" r="34" fill={`url(#${id}-ab)`} />
      <circle cx="190" cy="116" r="12" fill="#fff" opacity="0.35" />
      <path d="M186 128 l10 10 l18 -20" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" opacity="0.95" />
    </>
  );
}

function Software({ id }) {
  const bars = [40, 62, 48, 80, 66, 96, 78];
  return (
    <>
      <Stage id={id} glowX={300} glowY={70} />
      <g className="float">
        <rect x="56" y="38" width="290" height="186" rx="16" {...panel} style={{ fill: "var(--art-panel-2)" }} />
        <rect x="56" y="38" width="62" height="186" rx="16" fill={soft} />
        <circle cx="87" cy="62" r="10" fill={`url(#${id}-ab)`} />
        {[90, 108, 126, 144].map((y, i) => (
          <rect key={y} x="72" y={y} width={i === 0 ? 32 : 28} height="7" rx="3.5" fill={i === 0 ? "var(--art-a)" : ink} opacity={i === 0 ? 1 : 0.5} />
        ))}
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <rect x={132 + i * 70} y="54" width="60" height="40" rx="9" fill="none" stroke="var(--art-line)" />
            <rect x={142 + i * 70} y="64" width="22" height="5" rx="2.5" fill={ink} opacity="0.6" />
            <rect x={142 + i * 70} y="76" width={30 + i * 6} height="9" rx="4.5" fill={i === 1 ? "var(--art-b)" : "var(--art-a)"} />
          </g>
        ))}
        <rect x="132" y="104" width="200" height="106" rx="10" fill="none" stroke="var(--art-line)" />
        {bars.map((h, i) => (
          <rect key={i} className="grow" style={{ animationDelay: `${i * 0.08}s` }} x={146 + i * 26} y={200 - h} width="14" height={h} rx="4" fill={`url(#${id}-ca)`} />
        ))}
        <path d="M150 170 C 180 150, 200 176, 228 140 S 290 118, 320 120" fill="none" stroke="var(--art-b)" strokeWidth="2.5" />
        <circle className="pulse" cx="320" cy="120" r="5" fill="var(--art-b)" />
      </g>
      <g className="float-alt">
        <rect x="282" y="168" width="92" height="54" rx="12" {...panel} style={{ fill: "var(--art-panel-2)" }} />
        <circle cx="302" cy="195" r="11" fill="none" stroke="var(--art-a)" strokeWidth="4" strokeDasharray="52 70" transform="rotate(-90 302 195)" />
        <rect x="320" y="186" width="40" height="6" rx="3" fill={ink} opacity="0.6" />
        <rect x="320" y="198" width="28" height="6" rx="3" fill={soft} />
      </g>
    </>
  );
}

function Mobile({ id }) {
  const phone = (x, y, rot, accent, cls) => (
    <g className={cls}>
    <g transform={`rotate(${rot} ${x + 50} ${y + 90})`}>
      <rect x={x} y={y} width="100" height="180" rx="20" {...panel} style={{ fill: "var(--art-panel-2)" }} />
      <rect x={x + 38} y={y + 8} width="24" height="6" rx="3" fill={soft} />
      <rect x={x + 10} y={y + 24} width="80" height="56" rx="10" fill={`url(#${id}-${accent})`} />
      <rect x={x + 18} y={y + 36} width="40" height="6" rx="3" fill="#fff" opacity="0.85" />
      <rect x={x + 18} y={y + 48} width="28" height="5" rx="2.5" fill="#fff" opacity="0.6" />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x={x + 10} y={y + 90 + i * 24} width="80" height="18" rx="6" fill={soft} />
          <circle cx={x + 20} cy={y + 99 + i * 24} r="4" fill={i === 0 ? "var(--art-a)" : "var(--art-b)"} opacity="0.8" />
        </g>
      ))}
      <rect x={x + 30} y={y + 166} width="40" height="4" rx="2" fill={ink} opacity="0.5" />
    </g>
    </g>
  );
  return (
    <>
      <Stage id={id} glowX={210} glowY={110} />
      {phone(108, 46, -10, "bd", "float-alt")}
      {phone(196, 30, 7, "ab", "float")}
      <g className="float-alt">
        <rect x="270" y="58" width="104" height="38" rx="12" {...panel} style={{ fill: "var(--art-panel-2)" }} />
        <circle cx="290" cy="77" r="9" fill="var(--art-a)" />
        <path d="M285 77 l4 4 l7 -8" stroke="#fff" strokeWidth="2.2" fill="none" strokeLinecap="round" />
        <rect x="305" y="70" width="54" height="5" rx="2.5" fill={ink} opacity="0.6" />
        <rect x="305" y="80" width="36" height="5" rx="2.5" fill={soft} />
      </g>
      <g className="float">
        <rect x="34" y="170" width="88" height="34" rx="12" {...panel} style={{ fill: "var(--art-panel-2)" }} />
        {[0, 1, 2, 3, 4].map((i) => (
          <path key={i} d={`M${48 + i * 14} 181 l2.4 5 l5.4 .6 l-4 3.7 l1.1 5.3 l-4.9 -2.7 l-4.9 2.7 l1.1 -5.3 l-4 -3.7 l5.4 -.6 z`} fill="var(--art-c)" />
        ))}
      </g>
    </>
  );
}

function Marketing({ id }) {
  return (
    <>
      <Stage id={id} glowX={300} glowY={60} />
      <g className="float">
        <rect x="44" y="44" width="250" height="170" rx="16" {...panel} style={{ fill: "var(--art-panel-2)" }} />
        <rect x="62" y="60" width="70" height="8" rx="4" fill={ink} opacity="0.6" />
        <rect x="62" y="74" width="46" height="12" rx="6" fill="var(--art-a)" />
        {[110, 140, 170].map((y) => <line key={y} x1="62" x2="276" y1={y} y2={y} stroke="var(--art-line)" />)}
        <path d="M62 196 L62 176 C 96 170, 110 186, 142 160 S 200 150, 224 124 S 260 102, 276 92 L276 196 Z" fill={`url(#${id}-area)`} />
        <path d="M62 176 C 96 170, 110 186, 142 160 S 200 150, 224 124 S 260 102, 276 92" fill="none" stroke="var(--art-a)" strokeWidth="3" strokeLinecap="round" />
        <path d="M62 186 C 100 184, 130 180, 160 170 S 230 150, 276 140" fill="none" stroke="var(--art-b)" strokeWidth="2" strokeDasharray="5 5" opacity="0.8" />
        <circle className="pulse" cx="276" cy="92" r="6" fill="var(--art-a)" />
      </g>
      <g className="float-alt">
        <circle cx="318" cy="168" r="50" fill="var(--art-panel-2)" stroke="var(--art-line)" />
        <circle cx="318" cy="168" r="36" fill="none" stroke="var(--art-b)" strokeOpacity="0.5" strokeWidth="6" />
        <circle cx="318" cy="168" r="22" fill="none" stroke="var(--art-a)" strokeOpacity="0.8" strokeWidth="6" />
        <circle cx="318" cy="168" r="7" fill="var(--art-c)" />
        <path d="M352 126 L322 164" stroke={ink} strokeWidth="3" strokeLinecap="round" />
        <path d="M352 126 l12 -4 l-4 12 z" fill="var(--art-d)" />
      </g>
      <g className="float">
        <rect x="248" y="34" width="112" height="40" rx="12" {...panel} style={{ fill: "var(--art-panel-2)" }} />
        <path d="M264 60 l8 -8 l6 5 l10 -12" stroke="var(--art-a)" strokeWidth="2.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="298" y="46" width="48" height="6" rx="3" fill={ink} opacity="0.6" />
        <rect x="298" y="57" width="30" height="6" rx="3" fill="var(--art-a)" opacity="0.7" />
      </g>
    </>
  );
}

function Managed({ id }) {
  return (
    <>
      <Stage id={id} glowX={150} glowY={90} />
      <g className="float-alt">
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <rect x="70" y={64 + i * 50} width="170" height="40" rx="10" {...panel} style={{ fill: "var(--art-panel-2)" }} />
            <circle className="pulse" style={{ animationDelay: `${i * 0.5}s` }} cx="88" cy={84 + i * 50} r="4.5" fill="var(--art-a)" />
            <circle cx="102" cy={84 + i * 50} r="4.5" fill={i === 1 ? "var(--art-b)" : soft} />
            {[0, 1, 2, 3, 4, 5].map((j) => <rect key={j} x={150 + j * 13} y={76 + i * 50} width="6" height="16" rx="2" fill={soft} />)}
            <rect x="116" y={80 + i * 50} width="26" height="8" rx="4" fill={ink} opacity="0.4" />
          </g>
        ))}
      </g>
      <g className="float">
        <path d="M290 48 L340 66 V112 C340 146 318 168 290 182 C262 168 240 146 240 112 V66 Z" fill={`url(#${id}-ab)`} />
        <path d="M290 48 L340 66 V112 C340 146 318 168 290 182 Z" fill="#fff" opacity="0.12" />
        <path d="M268 114 l15 15 l29 -31" fill="none" stroke="#fff" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <g className="float-alt">
        <rect x="218" y="192" width="156" height="42" rx="12" {...panel} style={{ fill: "var(--art-panel-2)" }} />
        <path d="M230 214 h24 l6 -10 l8 20 l7 -14 l5 4 h80" fill="none" stroke="var(--art-a)" strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round" />
      </g>
    </>
  );
}

const PIECES = { web: Web, ai: Ai, software: Software, mobile: Mobile, marketing: Marketing, managed: Managed };

// `category` is a serviceCategories id: web | ai | software | mobile | marketing | managed.
export default function ServiceArt({ category, className = "" }) {
  const id = `sa${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  const Piece = PIECES[category] ?? Web;
  return (
    <div className={`art ${className}`} aria-hidden="true">
      <svg viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" focusable="false">
        <Defs id={id} />
        <Piece id={id} />
      </svg>
    </div>
  );
}
