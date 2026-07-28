// Kitchen counter room — tiled wall, countertop with envelopes, a
// calculator, a checkbook, a coin jar, a pendant lamp overhead, and
// pots/pans hanging in the background.
export default function BillsRoomBg() {
  return (
    <svg
      viewBox="0 0 1200 800"
      preserveAspectRatio="xMidYMid slice"
      className="absolute inset-0 w-full h-full"
      style={{ pointerEvents: "none" }}
    >
      <defs>
        <linearGradient id="bk-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#E8D4B5" />
          <stop offset="100%" stopColor="#C9B190" />
        </linearGradient>
        <linearGradient id="bk-counter" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#E8C9A5" />
          <stop offset="100%" stopColor="#B89A78" />
        </linearGradient>
        <linearGradient id="bk-base" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#A47B5A" />
          <stop offset="100%" stopColor="#7A5A40" />
        </linearGradient>
        <radialGradient id="bk-lamp" cx="50%" cy="40%" r="60%">
          <stop offset="0%" stopColor="rgba(245, 215, 138, 0.65)" />
          <stop offset="100%" stopColor="rgba(245, 215, 138, 0)" />
        </radialGradient>
      </defs>

      {/* Wall */}
      <rect x="0" y="0" width="1200" height="440" fill="url(#bk-wall)" />

      {/* Subway tile pattern on the wall (3 rows) */}
      <g stroke="rgba(58, 40, 32, 0.15)" strokeWidth="1.5" fill="none">
        {[0, 60, 120].map((y) => (
          <line key={`h${y}`} x1="0" y1={300 + y} x2="1200" y2={300 + y} />
        ))}
        {[0, 60, 120].map((y) => {
          const offset = (y / 60) % 2 === 0 ? 0 : 60;
          return Array.from({ length: 11 }).map((_, i) => (
            <line key={`v${y}-${i}`} x1={offset + i * 120} y1={300 + y} x2={offset + i * 120} y2={360 + y} />
          ));
        })}
      </g>

      {/* Counter base / cabinets */}
      <rect x="0" y="500" width="1200" height="120" fill="url(#bk-base)" />
      {/* Cabinet doors */}
      <g stroke="#5A4530" strokeWidth="2.5" fill="none">
        <rect x="20" y="520" width="180" height="90" rx="3" />
        <rect x="220" y="520" width="180" height="90" rx="3" />
        <rect x="800" y="520" width="180" height="90" rx="3" />
        <rect x="1000" y="520" width="180" height="90" rx="3" />
      </g>
      {/* Cabinet handles */}
      <g fill="#D4A857" stroke="#5A4530" strokeWidth="1.2">
        <rect x="100" y="556" width="20" height="6" rx="2" />
        <rect x="300" y="556" width="20" height="6" rx="2" />
        <rect x="880" y="556" width="20" height="6" rx="2" />
        <rect x="1080" y="556" width="20" height="6" rx="2" />
      </g>

      {/* Floor */}
      <path d="M 0 620 L 1200 620 L 1200 800 L 0 800 Z" fill="#8B6F4E" />
      {/* Tiled floor pattern */}
      <g stroke="rgba(58, 40, 32, 0.25)" strokeWidth="1.5">
        {[660, 720, 780].map((y) => (
          <line key={y} x1="0" y1={y} x2="1200" y2={y} />
        ))}
        {Array.from({ length: 8 }).map((_, i) => (
          <line key={i} x1={150 * i} y1="620" x2={150 * i - 30} y2="800" />
        ))}
      </g>

      {/* === Countertop (sits on top of base) === */}
      <rect x="0" y="480" width="1200" height="28" fill="url(#bk-counter)" stroke="#5A4530" strokeWidth="2.5" />

      {/* === Hanging rail with pots/pans (above counter) === */}
      <g>
        <rect x="320" y="80" width="560" height="6" rx="3" fill="#3A2820" />
        {/* S-hooks + pots */}
        {[400, 500, 600, 700, 800].map((x, i) => (
          <g key={x}>
            <path d={`M ${x} 86 Q ${x - 4} 96 ${x} 100`} stroke="#3A2820" strokeWidth="2" fill="none" />
            {i % 2 === 0 ? (
              // Frying pan
              <g>
                <ellipse cx={x} cy="118" rx="22" ry="6" fill="#3A2820" />
                <rect x={x - 22} y="112" width="44" height="14" rx="3" fill="#5A4530" stroke="#1A0F08" strokeWidth="1.5" />
                <rect x={x + 22} y="116" width="30" height="5" rx="2" fill="#7A5A40" stroke="#1A0F08" strokeWidth="1" />
              </g>
            ) : (
              // Pot
              <g>
                <rect x={x - 18} y="106" width="36" height="26" rx="3" fill="#7A6450" stroke="#1A0F08" strokeWidth="1.5" />
                <rect x={x - 22} y="104" width="44" height="6" rx="2" fill="#5A4530" stroke="#1A0F08" strokeWidth="1.5" />
                <path d={`M ${x - 24} 116 Q ${x - 30} 120 ${x - 26} 124`} stroke="#1A0F08" strokeWidth="2" fill="none" />
                <path d={`M ${x + 24} 116 Q ${x + 30} 120 ${x + 26} 124`} stroke="#1A0F08" strokeWidth="2" fill="none" />
              </g>
            )}
          </g>
        ))}
      </g>

      {/* Pendant lamp over counter center */}
      <line x1="600" y1="0" x2="600" y2="200" stroke="#3A2820" strokeWidth="2" />
      <path d="M 540 200 L 660 200 L 640 240 L 560 240 Z" fill="#C5705D" stroke="#3A2820" strokeWidth="2.5" />
      <rect x="555" y="240" width="90" height="5" rx="2" fill="#5A4530" />
      <ellipse cx="600" cy="290" rx="160" ry="80" fill="url(#bk-lamp)" className="animate-glow" style={{ animationDuration: "4s" }} />

      {/* Window above counter to the right */}
      <g>
        <rect x="1000" y="160" width="140" height="170" rx="6" fill="#FBF6EC" stroke="#5A4530" strokeWidth="4" />
        <rect x="1000" y="160" width="140" height="170" rx="4" fill="#A8C8C9" opacity="0.7" />
        <line x1="1070" y1="160" x2="1070" y2="330" stroke="#5A4530" strokeWidth="3" />
        <line x1="1000" y1="245" x2="1140" y2="245" stroke="#5A4530" strokeWidth="3" />
        <rect x="990" y="328" width="160" height="10" rx="3" fill="#7A5A40" />
      </g>

      {/* === Counter items === */}
      {/* Stack of envelopes (left) */}
      <g>
        <rect x="80" y="456" width="120" height="22" rx="2" fill="#F5D78A" stroke="#5A4530" strokeWidth="1.5" transform="rotate(-3 140 467)" />
        <path d="M 80 456 L 140 470 L 200 456" stroke="#5A4530" strokeWidth="1" fill="none" transform="rotate(-3 140 467)" />
        <rect x="76" y="438" width="124" height="22" rx="2" fill="#FBF6EC" stroke="#5A4530" strokeWidth="1.5" transform="rotate(1 138 449)" />
        <path d="M 76 438 L 138 452 L 200 438" stroke="#5A4530" strokeWidth="1" fill="none" transform="rotate(1 138 449)" />
        <rect x="84" y="422" width="118" height="22" rx="2" fill="#FBF6EC" stroke="#5A4530" strokeWidth="1.5" transform="rotate(-1 143 433)" />
        <rect x="84" y="422" width="16" height="22" fill="#C5705D" transform="rotate(-1 143 433)" />
      </g>

      {/* Calculator (center) */}
      <g>
        <rect x="280" y="438" width="100" height="50" rx="5" fill="#3A2820" stroke="#1A0F08" strokeWidth="2" />
        {/* Screen */}
        <rect x="288" y="444" width="84" height="14" rx="2" fill="#9CB89A" />
        <text x="368" y="456" textAnchor="end" fontFamily="DM Mono, monospace" fontSize="11" fill="#3A2820">$84.25</text>
        {/* Buttons grid */}
        <g fill="#7A6450" stroke="#1A0F08" strokeWidth="0.8">
          {[0, 1, 2, 3].map((c) =>
            [0, 1, 2].map((r) => (
              <rect key={`${c}-${r}`} x={290 + c * 22} y={462 + r * 9} width="18" height="7" rx="1.5" />
            ))
          )}
        </g>
      </g>

      {/* Checkbook (center-right) */}
      <g>
        <rect x="440" y="442" width="160" height="58" rx="4" fill="#6B8E5A" stroke="#3A5028" strokeWidth="2.5" />
        <rect x="448" y="450" width="144" height="42" rx="2" fill="#FBF6EC" />
        {/* Check lines */}
        <g stroke="#7A6450" strokeWidth="0.6" opacity="0.5">
          <line x1="454" y1="460" x2="586" y2="460" />
          <line x1="454" y1="470" x2="586" y2="470" />
          <line x1="454" y1="480" x2="540" y2="480" />
        </g>
        <text x="458" y="466" fontFamily="Caveat, cursive" fontSize="11" fill="#5A4530">pay to:</text>
      </g>

      {/* Coin jar (right) */}
      <g>
        <rect x="700" y="396" width="60" height="90" rx="6" fill="rgba(143, 184, 201, 0.4)" stroke="#5A4530" strokeWidth="2" />
        <rect x="694" y="392" width="72" height="10" rx="3" fill="#5A4530" />
        {/* Coins inside */}
        {[420, 432, 444, 456, 468].map((y, i) => (
          <ellipse key={y} cx={714 + (i % 2) * 18} cy={y + 20} rx="9" ry="3" fill="#D4A857" stroke="#7A5A40" strokeWidth="0.8" />
        ))}
        {/* Label */}
        <rect x="704" y="430" width="52" height="14" rx="2" fill="#FBF6EC" stroke="#5A4530" strokeWidth="1" transform="rotate(-3 730 437)" />
        <text x="730" y="441" textAnchor="middle" fontFamily="Caveat, cursive" fontSize="11" fill="#5A4530" transform="rotate(-3 730 437)">house</text>
      </g>

      {/* Kettle on the right */}
      <g>
        <ellipse cx="900" cy="490" rx="48" ry="6" fill="#3A2820" opacity="0.4" />
        <path d="M 856 480 Q 856 426 900 422 Q 944 426 944 480 Z" fill="#C5705D" stroke="#5A2810" strokeWidth="2.5" />
        <ellipse cx="900" cy="422" rx="40" ry="6" fill="#7A3525" stroke="#5A2810" strokeWidth="2" />
        {/* Spout */}
        <path d="M 944 440 L 968 432 L 970 446 L 944 452 Z" fill="#C5705D" stroke="#5A2810" strokeWidth="2" />
        {/* Handle */}
        <path d="M 884 422 Q 884 396 900 396 Q 916 396 916 422" stroke="#5A2810" strokeWidth="3" fill="none" />
        {/* Lid knob */}
        <circle cx="900" cy="418" r="4" fill="#5A2810" />
      </g>

      {/* Doorway on the right */}
      <g>
        <rect x="1080" y="200" width="100" height="280" rx="6" fill="#3A2820" stroke="#1A0F08" strokeWidth="3" />
        <rect x="1088" y="208" width="84" height="264" rx="4" fill="#7A5A40" />
        <circle cx="1098" cy="350" r="3.5" fill="#D4A857" />
        <rect x="1085" y="172" width="90" height="22" rx="11" fill="#FBF6EC" stroke="#5A4530" strokeWidth="2" />
        <text x="1130" y="187" textAnchor="middle" fontFamily="Caveat, cursive" fontSize="13" fill="#5A4530">↩ home</text>
      </g>

      {/* Vignette */}
      <radialGradient id="bk-vignette" cx="50%" cy="50%" r="70%">
        <stop offset="60%" stopColor="rgba(58, 40, 32, 0)" />
        <stop offset="100%" stopColor="rgba(58, 40, 32, 0.4)" />
      </radialGradient>
      <rect x="0" y="0" width="1200" height="800" fill="url(#bk-vignette)" />
    </svg>
  );
}
