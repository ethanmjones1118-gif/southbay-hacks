import type { ReactNode } from "react";

export type StickerKind =
  | "code"
  | "rocket"
  | "trophy"
  | "terminal"
  | "laptop"
  | "bulb"
  | "heart"
  | "sprout"
  | "bubble"
  | "sparkle"
  | "pencil"
  | "browser"
  | "bot"
  | "aiGood"
  | "firstHack"
  | "pizza";

const C = {
  bg: "#181F1C",
  line: "#2E3A35",
  sage: "#9BA69F",
  sageDark: "#6F7A73",
  butter: "#F4D35E",
  butterDeep: "#E2BC3F",
  butterLight: "#FFF4C2",
  mint: "#A8E6CF",
  mintDeep: "#7FD3B0",
  leaf: "#5FAF8A",
  coral: "#FF8B7B",
  coralDeep: "#E86F5F",
  cream: "#FFFDF7",
  paper: "#EDE9DD",
};

const HEART = "M50 86 C22 68 8 50 12 32 C16 16 38 10 50 28 C62 10 84 16 88 32 C92 50 78 68 50 86Z";
const SPARKLE = "M50 4 C54 34 66 46 96 50 C66 54 54 66 50 96 C46 66 34 54 4 50 C34 46 46 34 50 4Z";

function starPath(cx: number, cy: number, outer: number, inner: number, points = 5) {
  let d = "";
  for (let i = 0; i < points * 2; i++) {
    const r = i % 2 === 0 ? outer : inner;
    const a = (Math.PI / points) * i - Math.PI / 2;
    d += `${i === 0 ? "M" : "L"}${(cx + r * Math.cos(a)).toFixed(2)} ${(cy + r * Math.sin(a)).toFixed(2)}`;
  }
  return `${d}Z`;
}

const rl = { strokeLinecap: "round", strokeLinejoin: "round", fill: "none" } as const;

const ART: Record<StickerKind, ReactNode> = {
  code: (
    <>
      <rect x="4" y="18" width="92" height="64" rx="18" fill={C.bg} />
      <path d="M34 36 L20 50 L34 64" stroke={C.mint} strokeWidth="7" {...rl} />
      <path d="M57 32 L44 68" stroke={C.butter} strokeWidth="7" {...rl} />
      <path d="M66 36 L80 50 L66 64" stroke={C.mint} strokeWidth="7" {...rl} />
    </>
  ),
  rocket: (
    <g transform="rotate(38 50 50)">
      <path d="M41 78 Q50 104 59 78 Z" fill={C.coral} />
      <path d="M45 78 Q50 94 55 78 Z" fill={C.butter} />
      <path d="M37 58 L22 80 L39 76 Z" fill={C.coral} />
      <path d="M63 58 L78 80 L61 76 Z" fill={C.coral} />
      <path d="M50 4 C67 18 69 46 64 78 L36 78 C31 46 33 18 50 4 Z" fill={C.butter} />
      <path d="M40 18 Q50 10 60 18" stroke={C.coral} strokeWidth="5" {...rl} />
      <circle cx="50" cy="40" r="9" fill={C.bg} stroke={C.mint} strokeWidth="4" />
      <rect x="47" y="58" width="6" height="16" rx="3" fill={C.butterDeep} />
    </g>
  ),
  trophy: (
    <>
      <path d="M28 24 H14 Q12 48 34 50" stroke={C.butter} strokeWidth="7" {...rl} />
      <path d="M72 24 H86 Q88 48 66 50" stroke={C.butter} strokeWidth="7" {...rl} />
      <path d="M24 14 H76 V34 Q76 62 50 62 Q24 62 24 34 Z" fill={C.butter} />
      <rect x="43" y="60" width="14" height="14" fill={C.butterDeep} />
      <rect x="28" y="72" width="44" height="15" rx="5" fill={C.bg} />
      <rect x="38" y="77" width="24" height="5" rx="2.5" fill={C.butter} />
      <path d={starPath(50, 36, 12, 5.2)} fill={C.coral} />
      <path d="M32 21 V36" stroke={C.butterLight} strokeWidth="4" {...rl} />
    </>
  ),
  terminal: (
    <>
      <rect x="4" y="14" width="92" height="72" rx="12" fill={C.bg} />
      <path d="M4 26 A12 12 0 0 1 16 14 H84 A12 12 0 0 1 96 26 V31 H4 Z" fill={C.line} />
      <circle cx="16" cy="22.5" r="3.5" fill={C.coral} />
      <circle cx="27" cy="22.5" r="3.5" fill={C.butter} />
      <circle cx="38" cy="22.5" r="3.5" fill={C.mint} />
      <path d="M17 45 L28 54 L17 63" stroke={C.mint} strokeWidth="6" {...rl} />
      <path d="M34 66 H52" stroke={C.butter} strokeWidth="6" {...rl} />
      <path d="M60 46 H82 M60 56 H74" stroke={C.sage} strokeWidth="4" opacity="0.55" {...rl} />
    </>
  ),
  laptop: (
    <>
      <rect x="14" y="14" width="72" height="54" rx="9" fill={C.line} />
      <rect x="20" y="20" width="60" height="42" rx="5" fill={C.bg} />
      <g transform="translate(36 27) scale(0.28)">
        <path d={HEART} fill={C.coral} />
      </g>
      <path d="M28 54 H52" stroke={C.mint} strokeWidth="3.5" {...rl} />
      <path d="M58 54 H70" stroke={C.butter} strokeWidth="3.5" {...rl} />
      <path d="M2 70 H98 L91 83 Q89 87 84 87 H16 Q11 87 9 83 Z" fill={C.sage} />
      <rect x="40" y="70" width="20" height="5" rx="2.5" fill={C.sageDark} />
    </>
  ),
  bulb: (
    <>
      <path d="M50 0 V9 M16 12 L23 19 M84 12 L77 19 M4 42 H13 M87 42 H96" stroke={C.butter} strokeWidth="5" {...rl} />
      <path
        d="M50 16 C30 16 22 32 24 44 C26 56 36 60 38 68 H62 C64 60 74 56 76 44 C78 32 70 16 50 16 Z"
        fill={C.butter}
      />
      <path d="M35 38 Q37 28 46 26" stroke={C.butterLight} strokeWidth="5" {...rl} />
      <path d="M43 62 L46.5 48 L50 56 L53.5 48 L57 62" stroke="#C99A1E" strokeWidth="3" {...rl} />
      <rect x="37" y="67" width="26" height="17" rx="4" fill={C.sage} />
      <path d="M37 73 H63 M37 78.5 H63" stroke={C.sageDark} strokeWidth="2" {...rl} />
      <path d="M43 84 H57 Q55 93 50 93 Q45 93 43 84 Z" fill={C.line} />
    </>
  ),
  heart: (
    <>
      <path d={HEART} fill={C.coral} />
      <path d="M24 36 Q25 25 36 23" stroke="#FFD2CA" strokeWidth="6" {...rl} />
      <path d="M50 40 V60 M40 50 H60" stroke={C.cream} strokeWidth="6" {...rl} />
    </>
  ),
  sprout: (
    <>
      <path d="M50 62 V36" stroke={C.leaf} strokeWidth="6" {...rl} />
      <path d="M50 44 C36 46 18 38 16 18 C36 16 48 28 50 44 Z" fill={C.mint} />
      <path d="M50 38 C58 22 74 12 90 16 C88 36 70 44 50 38 Z" fill={C.mintDeep} />
      <path d="M48 42 C40 36 30 28 23 22" stroke={C.leaf} strokeWidth="2.5" {...rl} />
      <path d="M53 36 C62 30 72 24 82 21" stroke={C.leaf} strokeWidth="2.5" {...rl} />
      <path d="M28 64 H72 L66 93 H34 Z" fill={C.coral} />
      <rect x="23" y="58" width="54" height="11" rx="4" fill={C.coralDeep} />
    </>
  ),
  bubble: (
    <>
      <path
        d="M16 16 H84 Q94 16 94 26 V60 Q94 70 84 70 H42 L22 88 L27 70 H16 Q6 70 6 60 V26 Q6 16 16 16 Z"
        fill={C.mint}
      />
      <circle cx="32" cy="43" r="6.5" fill={C.bg} />
      <circle cx="50" cy="43" r="6.5" fill={C.bg} />
      <circle cx="68" cy="43" r="6.5" fill={C.bg} />
    </>
  ),
  sparkle: (
    <>
      <path d={SPARKLE} fill={C.butter} />
      <g transform="translate(66 2) scale(0.3)">
        <path d={SPARKLE} fill={C.mint} />
      </g>
    </>
  ),
  pencil: (
    <g transform="rotate(-38 50 50)">
      <path d="M38 8 Q38 0 46 0 H54 Q62 0 62 8 V14 H38 Z" fill={C.coral} />
      <rect x="38" y="12" width="24" height="9" fill={C.sage} />
      <rect x="38" y="20" width="24" height="52" fill={C.butter} />
      <rect x="46" y="20" width="8" height="52" fill={C.butterDeep} />
      <path d="M38 72 H62 L50 96 Z" fill="#F1D7B0" />
      <path d="M45.4 86.5 H54.6 L50 96 Z" fill={C.bg} />
    </g>
  ),
  browser: (
    <>
      <rect x="4" y="12" width="92" height="76" rx="11" fill={C.paper} />
      <path d="M4 23 A11 11 0 0 1 15 12 H85 A11 11 0 0 1 96 23 V30 H4 Z" fill={C.bg} />
      <circle cx="15" cy="21" r="3" fill={C.coral} />
      <circle cx="24" cy="21" r="3" fill={C.butter} />
      <circle cx="33" cy="21" r="3" fill={C.mint} />
      <rect x="42" y="17" width="46" height="8" rx="4" fill={C.line} />
      <rect x="13" y="40" width="40" height="8" rx="4" fill={C.bg} />
      <rect x="13" y="53" width="28" height="6" rx="3" fill={C.sage} />
      <rect x="13" y="66" width="24" height="11" rx="5.5" fill={C.butter} />
      <rect x="60" y="39" width="27" height="38" rx="7" fill={C.mint} />
    </>
  ),
  bot: (
    <>
      <path d="M50 22 V11" stroke={C.line} strokeWidth="5" {...rl} />
      <circle cx="50" cy="8" r="7" fill={C.coral} />
      <rect x="4" y="44" width="11" height="22" rx="5.5" fill={C.line} />
      <rect x="85" y="44" width="11" height="22" rx="5.5" fill={C.line} />
      <rect x="13" y="21" width="74" height="64" rx="22" fill={C.mint} />
      <rect x="23" y="33" width="54" height="36" rx="15" fill={C.bg} />
      <circle cx="39" cy="49" r="6" fill={C.butter} />
      <circle cx="61" cy="49" r="6" fill={C.butter} />
      <path d="M42 60 Q50 65 58 60" stroke={C.mint} strokeWidth="3.5" {...rl} />
      <rect x="38" y="74" width="24" height="4" rx="2" fill={C.mintDeep} />
    </>
  ),
  aiGood: (
    <>
      <rect x="-4" y="31" width="108" height="38" rx="19" fill={C.coral} />
      <text
        x="44"
        y="56"
        textAnchor="middle"
        fontFamily="Plus Jakarta Sans Variable, Plus Jakarta Sans, sans-serif"
        fontWeight="800"
        fontSize="17"
        letterSpacing="-0.6"
        fill={C.bg}
      >
        AI for good
      </text>
      <g transform="translate(86 41) scale(0.2)">
        <path d={SPARKLE} fill={C.bg} />
      </g>
    </>
  ),
  firstHack: (
    <>
      <circle cx="50" cy="50" r="45" fill={C.butter} />
      <circle cx="50" cy="50" r="37" stroke={C.bg} strokeWidth="2" strokeDasharray="4 5" fill="none" />
      <text
        x="50"
        y="49"
        textAnchor="middle"
        fontFamily="Plus Jakarta Sans Variable, Plus Jakarta Sans, sans-serif"
        fontWeight="800"
        fontSize="25"
        letterSpacing="-1"
        fill={C.bg}
      >
        1st
      </text>
      <text
        x="50"
        y="68"
        textAnchor="middle"
        fontFamily="JetBrains Mono Variable, JetBrains Mono, monospace"
        fontWeight="700"
        fontSize="12"
        letterSpacing="0.5"
        fill={C.bg}
      >
        HACK!
      </text>
    </>
  ),
  pizza: (
    <>
      <path d="M50 94 L13 22 Q50 4 87 22 Z" fill={C.butter} />
      <path d="M11 22 Q50 2 89 22" stroke="#D9934A" strokeWidth="11" {...rl} />
      <circle cx="40" cy="36" r="7" fill={C.coral} />
      <circle cx="61" cy="42" r="6" fill={C.coral} />
      <circle cx="49" cy="61" r="5" fill={C.coral} />
      <path d="M30 46 Q33 50 31 54" stroke={C.butterLight} strokeWidth="3" {...rl} />
    </>
  ),
};

export function StickerArt({ kind, className = "", title }: { kind: StickerKind; className?: string; title?: string }) {
  const art = ART[kind];
  return (
    <svg
      viewBox="-14 -14 128 128"
      className={`sticker-svg ${className}`}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      focusable="false"
    >
      {title ? <title>{title}</title> : null}
      <g className="diecut">{art}</g>
      <g>{art}</g>
    </svg>
  );
}
