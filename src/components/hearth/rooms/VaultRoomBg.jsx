// Warm archive / library room — wood-paneled walls, floor-to-ceiling
// bookshelves with category-labeled sections, a reading lamp, and a
// doorway on the right that "leads back" home (decorative only — the
// home button up top is the actual nav).
export default function VaultRoomBg({ tint = null }) {
  return (
    <svg
      viewBox="0 0 1200 800"
      preserveAspectRatio="xMidYMid slice"
      className="absolute inset-0 w-full h-full"
      style={{ pointerEvents: "none" }}
    >
      <defs>
        <linearGradient id="vw-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#C9A47C" />
          <stop offset="100%" stopColor="#A47B5A" />
        </linearGradient>
        <linearGradient id="vw-shelf" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#7A5A40" />
          <stop offset="100%" stopColor="#5A4530" />
        </linearGradient>
        <linearGradient id="vw-floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#8B6F4E" />
          <stop offset="100%" stopColor="#6B533A" />
        </linearGradient>
        <radialGradient id="vw-lamp" cx="50%" cy="40%" r="60%">
          <stop offset="0%" stopColor="rgba(245, 215, 138, 0.55)" />
          <stop offset="100%" stopColor="rgba(245, 215, 138, 0)" />
        </radialGradient>
        <radialGradient id="vw-door" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#F5D78A" />
          <stop offset="100%" stopColor="#C57B5D" />
        </radialGradient>
      </defs>

      {/* Wall */}
      <rect x="0" y="0" width="1200" height="560" fill="url(#vw-wall)" />
      {/* Vertical wood panel lines on the wall */}
      <g stroke="rgba(58, 40, 32, 0.18)" strokeWidth="1.5">
        {[80, 200, 1040, 1160].map((x) => (
          <line key={x} x1={x} y1="0" x2={x} y2="560" />
        ))}
      </g>

      {/* Floor */}
      <path d="M 0 560 L 1200 560 L 1200 800 L 0 800 Z" fill="url(#vw-floor)" />
      {/* Floorboard plank lines */}
      <g stroke="rgba(58, 40, 32, 0.22)" strokeWidth="1.5">
        <line x1="0" y1="600" x2="1200" y2="600" />
        <line x1="0" y1="660" x2="1200" y2="660" />
        <line x1="0" y1="720" x2="1200" y2="720" />
        <line x1="200" y1="560" x2="180" y2="800" />
        <line x1="520" y1="560" x2="500" y2="800" />
        <line x1="820" y1="560" x2="845" y2="800" />
      </g>

      {/* === Big bookshelf on the back wall === */}
      {/* Shelf frame */}
      <rect x="220" y="80" width="820" height="480" rx="6" fill="url(#vw-shelf)" stroke="#3A2820" strokeWidth="4" />
      {/* Horizontal shelf planks (4 rows) */}
      {[200, 320, 440, 560].map((y) => (
        <rect key={y} x="220" y={y} width="820" height="14" fill="#3A2820" />
      ))}
      {/* Vertical dividers (3 columns) */}
      {[490, 770].map((x) => (
        <rect key={x} x={x} y="80" width="6" height="480" fill="#3A2820" />
      ))}

      {/* Books, by section — 8 categories distributed across 12 cells (4 rows x 3 cols) */}
      {/* Cells go col-by-col, top to bottom: top-left, mid-left, lower-left, etc. */}
      {(() => {
        const cells = [
          [230, 90],  [500, 90],  [780, 90],
          [230, 214], [500, 214], [780, 214],
          [230, 334], [500, 334], [780, 334],
          [230, 454], [500, 454], [780, 454],
        ];
        const labels = ["IDs", "Insurance", "Housing", "Utilities", "Financial", "Medical", "Vehicle", "Family", "—", "—", "—", "—"];
        const colors = ["#C5705D", "#6B8E5A", "#D4A857", "#8FB8C9", "#4A7C59", "#E8A5B8", "#7A6450", "#D4A857", "#8B6F4E", "#8B6F4E", "#8B6F4E", "#8B6F4E"];

        return cells.map(([x, y], i) => {
          const label = labels[i];
          const color = colors[i];
          return (
            <g key={`cell-${i}`}>
              {/* Books in the cell */}
              {Array.from({ length: 9 }).map((_, b) => {
                const bx = x + 8 + b * 28;
                const bh = 80 + (b % 3) * 8;
                const by = y + 100 - bh;
                const bw = 24;
                const bc = b % 2 === 0 ? color : "#7A6450";
                return (
                  <g key={`b-${i}-${b}`}>
                    <rect x={bx} y={by} width={bw} height={bh} rx="2" fill={bc} stroke="#3A2820" strokeWidth="1" />
                    {/* Spine band */}
                    <rect x={bx + 4} y={by + 18} width={bw - 8} height="4" fill="rgba(255,255,255,0.18)" />
                    <rect x={bx + 4} y={by + bh - 24} width={bw - 8} height="3" fill="rgba(255,255,255,0.18)" />
                  </g>
                );
              })}
              {/* Section label plate */}
              <rect x={x + 18} y={y + 102} width="80" height="10" rx="2" fill="#FBF6EC" stroke="#3A2820" strokeWidth="0.8" />
              <text
                x={x + 58}
                y={y + 110}
                textAnchor="middle"
                fontFamily="Caveat, cursive"
                fontSize="11"
                fill="#5A4530"
              >
                {label}
              </text>
            </g>
          );
        });
      })()}

      {/* Decorative small pot on top of shelf */}
      <ellipse cx="280" cy="80" rx="20" ry="6" fill="#C5705D" />
      <path d="M 264 80 Q 262 60 280 56 Q 298 60 296 80 Z" fill="#C5705D" />
      <path d="M 280 56 Q 270 38 262 46" stroke="#6B8E5A" strokeWidth="2.5" fill="none" />
      <path d="M 280 56 Q 290 38 298 46" stroke="#6B8E5A" strokeWidth="2.5" fill="none" />
      <path d="M 280 56 Q 280 36 280 30" stroke="#6B8E5A" strokeWidth="2.5" fill="none" />

      {/* Tiny photo frame on top of shelf */}
      <rect x="940" y="60" width="40" height="28" rx="2" fill="#7A5A40" stroke="#3A2820" strokeWidth="1.5" />
      <rect x="944" y="64" width="32" height="20" fill="#E8A872" />

      {/* Hanging reading lamp (pendant) */}
      <line x1="600" y1="0" x2="600" y2="60" stroke="#3A2820" strokeWidth="2" />
      <ellipse cx="600" cy="80" rx="60" ry="22" fill="#D4A857" stroke="#3A2820" strokeWidth="2.5" />
      <ellipse cx="600" cy="82" rx="55" ry="18" fill="#F5C77E" />
      <ellipse cx="600" cy="170" rx="200" ry="90" fill="url(#vw-lamp)" className="animate-glow" style={{ animationDuration: "4s" }} />

      {/* Doorway on right wall (decorative — actual nav is the home button up top) */}
      <g>
        <rect x="1060" y="200" width="120" height="360" rx="8" fill="#3A2820" stroke="#1A0F08" strokeWidth="3" />
        <rect x="1070" y="210" width="100" height="340" rx="6" fill="url(#vw-door)" opacity="0.6" />
        {/* Door knob */}
        <circle cx="1086" cy="380" r="4" fill="#D4A857" stroke="#5A4530" strokeWidth="1.2" />
        {/* "home" sign */}
        <rect x="1085" y="170" width="70" height="22" rx="11" fill="#FBF6EC" stroke="#5A4530" strokeWidth="2" />
        <text x="1120" y="186" textAnchor="middle" fontFamily="Caveat, cursive" fontSize="14" fill="#5A4530">↩ home</text>
        {/* Doorway glow halo */}
        <ellipse cx="1120" cy="380" rx="140" ry="180" fill="url(#vw-door)" opacity="0.25" />
      </g>

      {/* A small step stool on the floor in front of the shelf */}
      <g>
        <rect x="320" y="610" width="80" height="14" rx="3" fill="#7A5A40" stroke="#3A2820" strokeWidth="2" />
        <rect x="328" y="624" width="8" height="36" fill="#7A5A40" />
        <rect x="384" y="624" width="8" height="36" fill="#7A5A40" />
      </g>

      {/* Tiny dust motes near the lamp light */}
      <g>
        <circle cx="540" cy="160" r="2" fill="#F5D78A" opacity="0.65" className="animate-flutter" style={{ animationDuration: "22s" }} />
        <circle cx="640" cy="200" r="1.5" fill="#FBF6EC" opacity="0.6" className="animate-flutter" style={{ animationDuration: "18s", animationDelay: "3s" }} />
        <circle cx="700" cy="140" r="1.8" fill="#F5D78A" opacity="0.55" className="animate-flutter" style={{ animationDuration: "26s", animationDelay: "5s" }} />
      </g>

      {/* Optional tint overlay (used by CategoryDetail to color the room) */}
      {tint && <rect x="0" y="0" width="1200" height="800" fill={tint} opacity="0.12" />}

      {/* Vignette */}
      <radialGradient id="vw-vignette" cx="50%" cy="50%" r="70%">
        <stop offset="60%" stopColor="rgba(58, 40, 32, 0)" />
        <stop offset="100%" stopColor="rgba(58, 40, 32, 0.4)" />
      </radialGradient>
      <rect x="0" y="0" width="1200" height="800" fill="url(#vw-vignette)" />
    </svg>
  );
}
