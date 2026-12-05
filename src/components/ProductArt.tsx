import type { ModelSpec } from "@/data/types";

/**
 * Stylised SVG illustration of a product type. Used on cards and as the
 * no-WebGL fallback. It is an illustration, never presented as a 3D model.
 */
export function ProductArt({ spec, className = "" }: { spec: ModelSpec; className?: string }) {
  const c = spec.color ?? "#1a1a1a";
  const a = spec.accent ?? "#FF5B24";
  const id = `g${spec.kind}${c.replace("#", "")}${a.replace("#", "")}`;
  return (
    <svg viewBox="0 0 200 200" className={className} role="img" aria-label={`${spec.kind} illustration`}>
      <defs>
        <radialGradient id={`${id}s`} cx="35%" cy="30%" r="75%">
          <stop offset="0" stopColor="#fff" stopOpacity="0.55" />
          <stop offset="0.5" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity="0.35" />
        </radialGradient>
        <linearGradient id={`${id}l`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.35" />
          <stop offset="1" stopColor="#000" stopOpacity="0.3" />
        </linearGradient>
      </defs>
      <ellipse cx="100" cy="178" rx="62" ry="7" fill="#000" opacity="0.25" />
      {draw(spec, c, a, id)}
    </svg>
  );
}

function draw(spec: ModelSpec, c: string, a: string, id: string) {
  const shine = `url(#${id}s)`;
  const lin = `url(#${id}l)`;
  switch (spec.kind) {
    case "football":
      return (
        <g>
          <circle cx="100" cy="95" r="70" fill={c} />
          <polygon points="100,70 124,87 115,115 85,115 76,87" fill={a} />
          {[[100, 32], [160, 78], [140, 148], [60, 148], [40, 78]].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="14" fill={a} />
          ))}
          <g stroke="#888" strokeWidth="1.4" fill="none">
            <path d="M100 70 L100 40 M124 87 L152 80 M115 115 L134 140 M85 115 L66 140 M76 87 L48 80" />
          </g>
          <circle cx="100" cy="95" r="70" fill={shine} />
        </g>
      );
    case "basketball":
      return (
        <g>
          <circle cx="100" cy="95" r="70" fill={c} />
          <g stroke={a} strokeWidth="4" fill="none">
            <path d="M30 95 H170 M100 25 V165" />
            <path d="M52 44 Q86 95 52 146 M148 44 Q114 95 148 146" />
          </g>
          <circle cx="100" cy="95" r="70" fill={shine} />
        </g>
      );
    case "volleyball":
      return (
        <g>
          <circle cx="100" cy="95" r="70" fill={c} />
          <path d="M100 25 Q60 70 100 95 Q140 70 100 25" fill={a} />
          <path d="M100 95 Q60 120 45 140 A70 70 0 0 0 100 165 Q100 120 100 95" fill="#f2c230" />
          <path d="M100 95 Q150 110 165 120 A70 70 0 0 0 160 60 Q130 80 100 95" fill={a} opacity="0.8" />
          <circle cx="100" cy="95" r="70" fill="none" stroke="#0003" strokeWidth="2" />
          <circle cx="100" cy="95" r="70" fill={shine} />
        </g>
      );
    case "tennisBall":
      return (
        <g>
          <circle cx="100" cy="95" r="66" fill={c} />
          <path d="M45 55 Q100 95 45 135 M155 55 Q100 95 155 135" stroke={a} strokeWidth="6" fill="none" />
          <circle cx="100" cy="95" r="66" fill={shine} />
        </g>
      );
    case "cricketBall":
      return (
        <g>
          <circle cx="100" cy="95" r="62" fill={c} />
          <path d="M62 45 Q100 95 62 145" stroke={a} strokeWidth="3" strokeDasharray="4 4" fill="none" />
          <path d="M72 42 Q110 95 72 148" stroke={a} strokeWidth="3" strokeDasharray="4 4" fill="none" />
          <circle cx="100" cy="95" r="62" fill={shine} />
        </g>
      );
    case "plainBall":
      return (
        <g>
          <circle cx="100" cy="100" r="56" fill={c} />
          {Array.from({ length: 30 }).map((_, i) => (
            <circle key={i} cx={70 + (i % 6) * 12} cy={68 + Math.floor(i / 6) * 14} r="3" fill="#0001" />
          ))}
          <circle cx="100" cy="100" r="56" fill={shine} />
        </g>
      );
    case "cricketBat":
      return (
        <g transform="rotate(-28 100 100)">
          <rect x="94" y="8" width="12" height="62" rx="5" fill="#141414" />
          {Array.from({ length: 8 }).map((_, i) => (
            <rect key={i} x="93" y={12 + i * 7} width="14" height="2.5" fill={a} />
          ))}
          <path d="M80 70 H120 L118 178 Q100 186 82 178 Z" fill={c} />
          <path d="M80 70 H120 L118 178 Q100 186 82 178 Z" fill={lin} />
          <rect x="84" y="80" width="32" height="22" fill={a} />
          <rect x="84" y="88" width="32" height="5" fill="#111" />
        </g>
      );
    case "runner":
    case "boot":
    case "spike": {
      const low = spec.kind !== "runner";
      return (
        <g transform="translate(0 10)">
          <path d={low ? "M22 128 Q20 92 46 88 L70 84 Q92 66 112 88 Q150 100 176 116 Q184 128 172 134 L30 136 Z" : "M22 126 Q18 76 44 70 L66 66 Q84 46 104 74 Q148 92 176 112 Q186 126 172 132 L30 134 Z"} fill={c} />
          <path d={low ? "M22 128 Q20 92 46 88 L70 84 Q92 66 112 88 Q150 100 176 116 Q184 128 172 134 L30 136 Z" : "M22 126 Q18 76 44 70 L66 66 Q84 46 104 74 Q148 92 176 112 Q186 126 172 132 L30 134 Z"} fill={lin} />
          <path d="M40 112 Q90 100 140 104" stroke={a} strokeWidth="8" strokeLinecap="round" fill="none" />
          {[0, 1, 2, 3].map((i) => (
            <line key={i} x1={88 + i * 12} y1={low ? 86 + i * 4 : 78 + i * 5} x2={98 + i * 12} y2={low ? 92 + i * 4 : 86 + i * 5} stroke="#eee" strokeWidth="3" strokeLinecap="round" />
          ))}
          <path d={low ? "M20 134 H178 Q182 142 172 144 H24 Q16 142 20 134 Z" : "M18 132 H180 Q186 148 172 150 H26 Q14 148 18 132 Z"} fill={low ? "#1a1a1a" : "#f2f2f2"} />
          {!low && <path d="M22 140 H176" stroke={a} strokeWidth="3" />}
          {spec.kind === "boot" && [40, 60, 110, 135, 160].map((x) => <rect key={x} x={x} y="144" width="7" height="10" rx="2" fill={a} />)}
          {spec.kind === "spike" && [110, 125, 140, 155].map((x) => <path key={x} d={`M${x} 144 l4 10 l4 -10 z`} fill="#bbb" />)}
        </g>
      );
    }
    case "badmintonRacket":
    case "tennisRacket": {
      const t = spec.kind === "tennisRacket";
      return (
        <g transform="rotate(-25 100 100)">
          <ellipse cx="100" cy="62" rx={t ? 42 : 34} ry={t ? 52 : 46} fill="none" stroke={c} strokeWidth={t ? 8 : 5} />
          <clipPath id={`${id}c`}><ellipse cx="100" cy="62" rx={t ? 38 : 31} ry={t ? 48 : 43} /></clipPath>
          <g clipPath={`url(#${id}c)`} stroke="#ddd" strokeWidth="1">
            {Array.from({ length: 12 }).map((_, i) => <line key={i} x1={56 + i * 8} y1="0" x2={56 + i * 8} y2="130" />)}
            {Array.from({ length: 14 }).map((_, i) => <line key={`h${i}`} x1="40" y1={12 + i * 8} x2="160" y2={12 + i * 8} />)}
          </g>
          <path d={`M${t ? 70 : 82} 38 A${t ? 42 : 34} ${t ? 52 : 46} 0 0 1 ${t ? 130 : 118} 38`} stroke={a} strokeWidth={t ? 8 : 5} fill="none" />
          <rect x={t ? 95 : 98} y={t ? 112 : 106} width={t ? 10 : 4} height={t ? 30 : 46} fill={c} />
          <rect x={t ? 93 : 94} y={t ? 140 : 150} width={t ? 14 : 12} height={t ? 44 : 34} rx="4" fill={t ? "#1b1b1b" : a} />
        </g>
      );
    }
    case "shuttle":
      return (
        <g transform="rotate(25 100 100)">
          <path d="M70 40 L130 40 L112 130 L88 130 Z" fill={c} stroke="#ccc" />
          {Array.from({ length: 7 }).map((_, i) => <line key={i} x1={72 + i * 9.5} y1="40" x2={89 + i * 3.7} y2="130" stroke="#bbb" />)}
          <path d="M84 70 H116 M80 100 H120" stroke="#333" strokeWidth="2" />
          <rect x="86" y="128" width="28" height="10" fill={a} />
          <path d="M86 138 Q100 168 114 138 Z" fill="#f1eee6" />
        </g>
      );
    case "glove":
      return (
        <g>
          <path d="M60 60 Q60 22 100 22 Q146 22 146 70 Q146 110 126 120 L76 120 Q58 110 60 60 Z" fill={c} />
          <path d="M60 80 Q40 82 44 104 Q48 120 70 114" fill={c} />
          <path d="M60 60 Q60 22 100 22 Q146 22 146 70 Q146 110 126 120 L76 120 Q58 110 60 60 Z" fill={shine} />
          <rect x="72" y="118" width="58" height="12" fill={a} />
          <rect x="74" y="130" width="54" height="40" rx="6" fill={c} />
          <rect x="74" y="156" width="54" height="14" rx="4" fill={a} />
        </g>
      );
    case "dumbbell":
      return (
        <g transform="rotate(-18 100 100)">
          <rect x="60" y="94" width="80" height="12" rx="4" fill="#cfd3d6" />
          {[30, 140].map((x) => (
            <g key={x}>
              <polygon points={`${x},70 ${x + 30},70 ${x + 30},130 ${x},130`} fill={c} />
              <rect x={x + (x < 100 ? 22 : 2)} y="70" width="6" height="60" fill={a} />
            </g>
          ))}
        </g>
      );
    case "kettlebell":
      return (
        <g>
          <path d="M70 70 Q70 30 100 30 Q130 30 130 70" stroke={c} strokeWidth="14" fill="none" />
          <circle cx="100" cy="115" r="52" fill={c} />
          <circle cx="100" cy="115" r="52" fill={shine} />
          <path d="M50 115 H150" stroke={a} strokeWidth="3" />
        </g>
      );
    case "jersey":
      return (
        <g>
          <path d="M70 30 Q100 48 130 30 L170 52 L156 86 L138 78 L138 170 H62 L62 78 L44 86 L30 52 Z" fill={c} />
          <path d="M70 30 Q100 48 130 30 L170 52 L156 86 L138 78 L138 170 H62 L62 78 L44 86 L30 52 Z" fill={lin} />
          <path d="M70 30 Q100 52 130 30" stroke={a} strokeWidth="5" fill="none" />
          <path d="M160 74 L150 70 M40 74 L50 70" stroke={a} strokeWidth="6" />
          <text x="100" y="130" textAnchor="middle" fontSize="44" fontWeight="900" fill={a} fontFamily="Arial Black, Impact, sans-serif">10</text>
          <text x="100" y="82" textAnchor="middle" fontSize="10" fontWeight="900" fill={a} fontFamily="Arial, sans-serif" letterSpacing="2">SV SPORTS</text>
        </g>
      );
    case "helmet":
      return (
        <g>
          <path d="M40 110 Q40 40 104 38 Q164 40 164 112 Z" fill={c} />
          <path d="M40 110 Q40 40 104 38 Q164 40 164 112 Z" fill={shine} />
          <path d="M100 38 Q96 70 100 110" stroke={a} strokeWidth="8" fill="none" />
          <path d="M150 104 Q178 104 182 116 L150 118 Z" fill={c} />
          {spec.variant === "grill" ? (
            <g stroke="#c9ced2" strokeWidth="4" fill="none">
              <path d="M120 118 Q150 150 176 120 M118 132 Q150 166 178 134" />
              <path d="M140 118 V156 M160 118 V150" />
            </g>
          ) : (
            [70, 100, 130].map((x) => <rect key={x} x={x - 8} y="56" width="16" height="22" rx="8" fill="#0009" />)
          )}
          <rect x="38" y="108" width="130" height="8" rx="4" fill="#111" />
        </g>
      );
    case "bag":
      return (
        <g>
          <path d="M70 70 Q100 30 130 70" stroke="#111" strokeWidth="7" fill="none" />
          <rect x="30" y="70" width="140" height="90" rx="40" fill={c} />
          <rect x="30" y="70" width="140" height="90" rx="40" fill={lin} />
          <rect x="24" y="80" width="14" height="70" rx="7" fill={a} />
          <rect x="162" y="80" width="14" height="70" rx="7" fill={a} />
          <path d="M50 80 H150" stroke="#ccc" strokeWidth="2" />
          <rect x="70" y="112" width="60" height="22" rx="6" fill={a} />
        </g>
      );
    case "bottle":
      return (
        <g transform="rotate(-10 100 100)">
          <rect x="84" y="20" width="32" height="22" rx="4" fill={a} />
          <path d="M80 42 H120 L132 62 V170 Q132 178 124 178 H76 Q68 178 68 170 V62 Z" fill={c} />
          <path d="M80 42 H120 L132 62 V170 Q132 178 124 178 H76 Q68 178 68 170 V62 Z" fill={lin} />
          <rect x="68" y="110" width="64" height="22" fill={a} />
        </g>
      );
    case "hockeyStick":
      return (
        <g transform="rotate(-22 100 100)">
          <rect x="94" y="10" width="12" height="40" rx="5" fill="#111" />
          <rect x="95" y="50" width="10" height="110" fill={c} />
          <rect x="95" y="100" width="10" height="20" fill={a} />
          <path d="M95 158 Q95 186 120 186 Q138 186 136 170" stroke={c} strokeWidth="10" fill="none" strokeLinecap="round" />
        </g>
      );
    case "mat":
      return (
        <g>
          <path d="M40 120 L170 120 L150 160 L20 160 Z" fill={c} />
          <ellipse cx="62" cy="96" rx="40" ry="26" fill={c} />
          <ellipse cx="62" cy="96" rx="40" ry="26" fill={shine} />
          <ellipse cx="38" cy="96" rx="12" ry="24" fill="#0003" />
          <path d="M70 72 V120 M86 74 V118" stroke={a} strokeWidth="5" />
        </g>
      );
    case "paddle":
      return (
        <g transform="rotate(-25 100 100)">
          <rect x="90" y="110" width="20" height="62" rx="6" fill="#c8a06a" />
          <ellipse cx="100" cy="70" rx="50" ry="56" fill={c} />
          <ellipse cx="100" cy="70" rx="50" ry="56" fill={shine} />
          <rect x="89" y="118" width="22" height="8" fill={a} />
        </g>
      );
    case "goggles":
      return (
        <g>
          <path d="M20 100 Q100 150 180 100" stroke="#111" strokeWidth="5" fill="none" />
          {[64, 136].map((x) => (
            <g key={x}>
              <ellipse cx={x} cy="96" rx="32" ry="22" fill={spec.accent ?? "#bbb"} />
              <ellipse cx={x} cy="96" rx="26" ry="17" fill={c} />
              <ellipse cx={x - 8} cy="90" rx="8" ry="5" fill="#fff" opacity="0.5" />
            </g>
          ))}
          <rect x="94" y="92" width="12" height="6" rx="3" fill={spec.accent ?? "#bbb"} />
        </g>
      );
    case "cone":
      return (
        <g>
          <path d="M100 30 L140 160 H60 Z" fill={c} />
          <path d="M100 30 L140 160 H60 Z" fill={lin} />
          <path d="M84 84 H116 L120 100 H80 Z" fill={a} />
          <rect x="40" y="158" width="120" height="10" rx="3" fill={c} />
        </g>
      );
    default:
      return <circle cx="100" cy="95" r="60" fill={c} />;
  }
}
