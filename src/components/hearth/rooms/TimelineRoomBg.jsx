// Planning study room — wallpaper, big wall calendar + clock, wooden
// desk in the foreground with planner, sticky notes, coffee mug.
// Doorway to the side leading home.
export default function TimelineRoomBg() {
  return (
    <svg
      viewBox="0 0 1200 800"
      preserveAspectRatio="xMidYMid slice"
      className="absolute inset-0 w-full h-full"
      style={{ pointerEvents: "none" }}
    >
      <defs>
        <linearGradient id="tw-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#D9C5A8" />
          <stop offset="100%" stopColor="#B89A78" />
        </linearGradient>
        <linearGradient id="tw-desk" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#A47B5A" />
          <stop offset="100%" stopColor="#7A5A40" />
        </linearGradient>
        <linearGradient id="tw-floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#7A5A40" />
          <stop offset="100%" stopColor="#5A4530" />
        </linearGradient>
        <radialGradient id="tw-window" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#F5D78A" />
          <stop offset="100%" stopColor="#8FB8C9" />
        </radialGradient>
      </defs>

      {/* Wall with subtle wallpaper pattern (vertical pinstripes) */}
      <rect x="0" y="0" width="1200" height="500" fill="url(#tw-wall)" />
      <g stroke="rgba(255, 240, 220, 0.18)" strokeWidth="1">
        {Array.from({ length: 30 }).map((_, i) => (
          <line key={i} x1={40 + i * 40} y1="0" x2={40 + i * 40} y2="500" />
        ))}
      </g>

      {/* Floor */}
      <path d="M 0 500 L 1200 500 L 1200 800 L 0 800 Z" fill="url(#tw-floor)" />
      <g stroke="rgba(58, 40, 32, 0.22)" strokeWidth="1.4">
        <line x1="0" y1="560" x2="1200" y2="560" />
        <line x1="0" y1="640" x2="1200" y2="640" />
        <line x1="0" y1="720" x2="1200" y2="720" />
        <line x1="280" y1="500" x2="260" y2="800" />
        <line x1="640" y1="500" x2="620" y2="800" />
        <line x1="960" y1="500" x2="980" y2="800" />
      </g>

      {/* === Large wall calendar (the hero) === */}
      <g>
        {/* Calendar nail */}
        <circle cx="600" cy="70" r="3" fill="#3A2820" />
        {/* Calendar paper */}
        <rect x="430" y="80" width="340" height="380" rx="6" fill="#FBF6EC" stroke="#3A2820" strokeWidth="3" />
        {/* Header (terracotta) */}
        <rect x="430" y="80" width="340" height="80" fill="#C5705D" />
        <text x="600" y="135" textAnchor="middle" fontFamily="Fraunces, serif" fontSize="48" fontWeight="700" fill="#FBF6EC">MAY</text>
        <text x="600" y="153" textAnchor="middle" fontFamily="DM Sans, sans-serif" fontSize="12" fill="rgba(251,246,236,0.85)">two thousand twenty-six</text>
        {/* Day-of-week row */}
        <g fontFamily="DM Sans, sans-serif" fontSize="14" fill="#7A6450" textAnchor="middle" fontWeight="600">
          {["S","M","T","W","T","F","S"].map((d, i) => (
            <text key={i} x={462 + i * 48} y="190">{d}</text>
          ))}
        </g>
        <line x1="440" y1="200" x2="760" y2="200" stroke="#7A6450" strokeWidth="1.2" />
        {/* Day numbers (5 weeks of May) */}
        <g fontFamily="DM Sans, sans-serif" fontSize="16" fill="#3A3128" textAnchor="middle">
          {Array.from({ length: 31 }, (_, i) => i + 1).map((d, i) => {
            const col = i % 7;
            const row = Math.floor(i / 7);
            const cx = 462 + col * 48;
            const cy = 232 + row * 42;
            return <text key={d} x={cx} y={cy}>{d}</text>;
          })}
        </g>
        {/* Today marker (May 24, sunday week 4 col 0 = i=23) — circled */}
        <circle cx="462" cy="316" r="14" fill="none" stroke="#C5705D" strokeWidth="2.5" />
        {/* Highlight upcoming dates with little dots */}
        <circle cx="606" cy="232" r="3" fill="#6B8E5A" />{/* May 5 */}
        <circle cx="606" cy="316" r="3" fill="#D4A857" />{/* May 26 */}
        <circle cx="750" cy="358" r="3" fill="#C5705D" />{/* May 31 */}
      </g>

      {/* Wall clock to the left */}
      <g>
        <circle cx="180" cy="200" r="62" fill="#FBF6EC" stroke="#3A2820" strokeWidth="4" />
        <circle cx="180" cy="200" r="56" fill="none" stroke="#5A4530" strokeWidth="1" />
        {/* Tick marks */}
        {[0, 90, 180, 270].map((deg) => {
          const rad = (deg * Math.PI) / 180;
          const x1 = 180 + Math.cos(rad) * 48;
          const y1 = 200 + Math.sin(rad) * 48;
          const x2 = 180 + Math.cos(rad) * 54;
          const y2 = 200 + Math.sin(rad) * 54;
          return <line key={deg} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#3A2820" strokeWidth="2.5" />;
        })}
        {/* Hour hand */}
        <line x1="180" y1="200" x2="180" y2="170" stroke="#3A2820" strokeWidth="4" strokeLinecap="round" />
        {/* Minute hand */}
        <line x1="180" y1="200" x2="218" y2="200" stroke="#3A2820" strokeWidth="3" strokeLinecap="round" />
        {/* Center pivot */}
        <circle cx="180" cy="200" r="3.5" fill="#C5705D" />
      </g>

      {/* Window on the right with sky */}
      <g>
        <rect x="900" y="100" width="180" height="220" rx="6" fill="#FBF6EC" stroke="#5A4530" strokeWidth="5" />
        <rect x="900" y="100" width="180" height="220" rx="4" fill="url(#tw-window)" opacity="0.85" />
        <line x1="990" y1="100" x2="990" y2="320" stroke="#5A4530" strokeWidth="3.5" />
        <line x1="900" y1="210" x2="1080" y2="210" stroke="#5A4530" strokeWidth="3.5" />
        <rect x="888" y="318" width="204" height="12" rx="3" fill="#7A5A40" />
        {/* Small bird silhouette */}
        <path d="M 950 160 Q 956 156 962 160 Q 968 156 974 160" stroke="#3A2820" strokeWidth="2" fill="none" strokeLinecap="round" />
      </g>

      {/* Sticky notes on the wall around the calendar */}
      <g transform="rotate(-4 380 130)">
        <rect x="350" y="110" width="60" height="60" fill="#F5D78A" stroke="#5A4530" strokeWidth="1" />
        <text x="380" y="140" textAnchor="middle" fontFamily="Caveat, cursive" fontSize="16" fill="#5A4530">call dr</text>
        <text x="380" y="156" textAnchor="middle" fontFamily="Caveat, cursive" fontSize="14" fill="#5A4530">patel ✶</text>
      </g>
      <g transform="rotate(6 800 130)">
        <rect x="780" y="110" width="60" height="60" fill="#E8A5B8" stroke="#5A4530" strokeWidth="1" />
        <text x="810" y="140" textAnchor="middle" fontFamily="Caveat, cursive" fontSize="14" fill="#5A4530">parent</text>
        <text x="810" y="156" textAnchor="middle" fontFamily="Caveat, cursive" fontSize="14" fill="#5A4530">teacher</text>
      </g>

      {/* === Wooden desk in foreground === */}
      <g>
        {/* Desktop */}
        <rect x="60" y="490" width="1080" height="36" rx="6" fill="url(#tw-desk)" stroke="#3A2820" strokeWidth="3" />
        {/* Desk legs */}
        <rect x="100" y="526" width="22" height="80" fill="#7A5A40" stroke="#3A2820" strokeWidth="2" />
        <rect x="1078" y="526" width="22" height="80" fill="#7A5A40" stroke="#3A2820" strokeWidth="2" />
        {/* Drawer hint */}
        <rect x="60" y="490" width="1080" height="8" fill="#5A4530" opacity="0.4" />
      </g>

      {/* Planner / open notebook on desk (left) */}
      <g>
        <rect x="150" y="448" width="180" height="50" rx="3" fill="#FBF6EC" stroke="#5A4530" strokeWidth="2" />
        {/* Spiral binding */}
        <g stroke="#7A6450" strokeWidth="1.5">
          {[0,1,2,3,4,5,6,7,8,9,10,11].map((i) => (
            <line key={i} x1={155 + i * 15} y1="446" x2={155 + i * 15} y2="455" />
          ))}
        </g>
        {/* Lines */}
        <g stroke="#7A6450" strokeWidth="0.7" opacity="0.5">
          <line x1="160" y1="468" x2="320" y2="468" />
          <line x1="160" y1="478" x2="320" y2="478" />
          <line x1="160" y1="488" x2="280" y2="488" />
        </g>
        <text x="170" y="466" fontFamily="Caveat, cursive" fontSize="13" fill="#C5705D">today ✶</text>
      </g>

      {/* Coffee mug on desk (right) */}
      <g>
        <ellipse cx="980" cy="490" rx="32" ry="6" fill="#3A2820" opacity="0.4" />
        <rect x="952" y="445" width="56" height="45" rx="4" fill="#C5705D" stroke="#3A2820" strokeWidth="2.5" />
        <ellipse cx="980" cy="448" rx="26" ry="5" fill="#5A2810" />
        <ellipse cx="980" cy="448" rx="22" ry="4" fill="#3A1810" />
        {/* Handle */}
        <path d="M 1008 458 Q 1024 458 1024 472 Q 1024 484 1008 484" stroke="#3A2820" strokeWidth="3" fill="none" />
        {/* Steam wisps */}
        <g className="animate-glow" style={{ animationDuration: "2.5s" }}>
          <path d="M 968 435 Q 972 425 968 415 Q 965 408 970 400" stroke="#FBF6EC" strokeWidth="2" fill="none" opacity="0.55" strokeLinecap="round" />
          <path d="M 988 435 Q 992 425 988 415 Q 985 408 990 400" stroke="#FBF6EC" strokeWidth="2" fill="none" opacity="0.55" strokeLinecap="round" />
        </g>
      </g>

      {/* Pen + small plant on desk (middle area) */}
      <g>
        {/* Pen */}
        <rect x="380" y="478" width="80" height="6" rx="3" fill="#3A2820" transform="rotate(-12 420 481)" />
        <rect x="450" y="476" width="14" height="10" fill="#C5705D" transform="rotate(-12 457 481)" />
      </g>
      <g>
        {/* Small plant in pot */}
        <rect x="730" y="466" width="34" height="24" rx="3" fill="#7A5A40" stroke="#3A2820" strokeWidth="2" />
        <path d="M 738 466 Q 740 444 750 442 Q 760 444 762 466 Z" fill="#7BA86A" />
        <path d="M 750 442 Q 744 430 738 434" stroke="#6B8E5A" strokeWidth="2" fill="none" />
        <path d="M 750 442 Q 756 430 762 434" stroke="#6B8E5A" strokeWidth="2" fill="none" />
      </g>

      {/* Doorway on the left wall */}
      <g>
        <rect x="20" y="320" width="100" height="240" rx="6" fill="#3A2820" stroke="#1A0F08" strokeWidth="3" />
        <rect x="28" y="328" width="84" height="224" rx="4" fill="#7A5A40" />
        <circle cx="38" cy="450" r="3.5" fill="#D4A857" />
        <rect x="28" y="294" width="84" height="20" rx="10" fill="#FBF6EC" stroke="#5A4530" strokeWidth="2" />
        <text x="70" y="308" textAnchor="middle" fontFamily="Caveat, cursive" fontSize="12" fill="#5A4530">↩ home</text>
      </g>

      {/* Vignette */}
      <radialGradient id="tw-vignette" cx="50%" cy="50%" r="70%">
        <stop offset="60%" stopColor="rgba(58, 40, 32, 0)" />
        <stop offset="100%" stopColor="rgba(58, 40, 32, 0.4)" />
      </radialGradient>
      <rect x="0" y="0" width="1200" height="800" fill="url(#tw-vignette)" />
    </svg>
  );
}
