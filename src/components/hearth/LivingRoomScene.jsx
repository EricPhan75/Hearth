// Hand-painted living room background SVG with idle animations.
// Now includes clickable in-scene "hotspots" wired to vault categories.
// Props:
//   onHotspot(key, evt)       - click handler for a hotspot key
//   onHotspotEnter(key, evt)  - mouseenter, used by parent to show tooltip
//   onHotspotLeave()          - mouseleave
//
// Hotspot keys: utilities | family | medical | vehicle | timeline |
//               financial | cabinet | bills
export default function LivingRoomScene({ onHotspot, onHotspotEnter, onHotspotLeave }) {
  const hot = (key) => ({
    className: "hotspot",
    onClick: (e) => onHotspot?.(key, e),
    onMouseEnter: (e) => onHotspotEnter?.(key, e),
    onMouseLeave: () => onHotspotLeave?.(),
  });

  return (
    <svg
      viewBox="0 0 1200 800"
      preserveAspectRatio="xMidYMid slice"
      className="absolute inset-0 w-full h-full"
      style={{ pointerEvents: "none" }}
    >
      <defs>
        <linearGradient id="wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#E8C9A5" />
          <stop offset="100%" stopColor="#D9B58A" />
        </linearGradient>
        <linearGradient id="floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#A47B5A" />
          <stop offset="100%" stopColor="#7A5A40" />
        </linearGradient>
        <radialGradient id="sunset" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#F5D78A" />
          <stop offset="60%" stopColor="#E8A872" />
          <stop offset="100%" stopColor="#C57B5D" />
        </radialGradient>
        <radialGradient id="firelight" cx="50%" cy="60%" r="50%">
          <stop offset="0%" stopColor="rgba(245, 180, 100, 0.55)" />
          <stop offset="100%" stopColor="rgba(245, 180, 100, 0)" />
        </radialGradient>
        <radialGradient id="windowglow" cx="50%" cy="50%" r="60%">
          <stop offset="0%" stopColor="rgba(245, 215, 138, 0.55)" />
          <stop offset="100%" stopColor="rgba(245, 215, 138, 0)" />
        </radialGradient>
        <linearGradient id="wood" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#A47B5A" />
          <stop offset="100%" stopColor="#7A5A40" />
        </linearGradient>
        <linearGradient id="steel" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#4A4540" />
          <stop offset="100%" stopColor="#2A2520" />
        </linearGradient>
      </defs>

      {/* Wall */}
      <rect x="0" y="0" width="1200" height="560" fill="url(#wall)" />
      <rect x="0" y="0" width="1200" height="560" fill="rgba(197, 112, 93, 0.04)" />

      {/* Floor */}
      <path d="M 0 560 L 1200 560 L 1200 800 L 0 800 Z" fill="url(#floor)" />
      <g stroke="rgba(58, 49, 40, 0.15)" strokeWidth="1.5" fill="none">
        <path d="M 0 580 L 1200 580" />
        <path d="M 0 620 L 1200 620" />
        <path d="M 0 670 L 1200 670" />
        <path d="M 0 730 L 1200 730" />
        <path d="M 200 560 L 180 800" />
        <path d="M 500 560 L 490 800" />
        <path d="M 800 560 L 815 800" />
        <path d="M 1050 560 L 1075 800" />
      </g>

      {/* === Back wall: Two windows === */}
      {/* Left window */}
      <g>
        <rect x="320" y="120" width="180" height="240" rx="8" fill="#FBF6EC" stroke="#5A4530" strokeWidth="5" />
        <rect x="320" y="120" width="180" height="240" rx="6" fill="url(#sunset)" opacity="0.85" />
        <line x1="410" y1="120" x2="410" y2="360" stroke="#5A4530" strokeWidth="4" />
        <line x1="320" y1="240" x2="500" y2="240" stroke="#5A4530" strokeWidth="4" />
        <rect x="305" y="358" width="210" height="14" rx="3" fill="#7A5A40" />
        <path d="M 280 100 Q 290 240 285 370 Q 305 365 310 240 Q 305 110 280 100 Z" fill="#C5705D" opacity="0.85" className="animate-sway" style={{ transformOrigin: "top center" }} />
        <path d="M 540 100 Q 530 240 535 370 Q 515 365 510 240 Q 515 110 540 100 Z" fill="#C5705D" opacity="0.85" className="animate-sway" style={{ animationDelay: "1.5s", transformOrigin: "top center" }} />
        <rect x="270" y="98" width="260" height="6" rx="3" fill="#5A4530" />
        <ellipse cx="410" cy="240" rx="260" ry="200" fill="url(#windowglow)" />
      </g>

      {/* === VEHICLE hotspot — car silhouette visible through left window's lower pane === */}
      <g {...hot("vehicle")}>
        <title>Vehicle · registration & service</title>
        {/* Distant rolling hill behind the car */}
        <path d="M 320 350 Q 410 320 500 348 L 500 360 L 320 360 Z" fill="#9C7A5A" opacity="0.55" />
        {/* Car body — three-quarter side view */}
        <path d="M 348 348 L 360 326 Q 372 316 396 316 L 432 316 Q 446 316 452 326 L 462 348 Z" fill="#3D5A6E" stroke="#1F2E3A" strokeWidth="1.5" />
        {/* Car window highlight */}
        <path d="M 374 326 Q 386 320 408 320 L 432 320 Q 442 322 446 330 L 446 338 L 374 338 Z" fill="#A7C2D4" opacity="0.7" />
        {/* Wheels */}
        <circle cx="370" cy="352" r="7" fill="#1F1810" />
        <circle cx="370" cy="352" r="3" fill="#5A4530" />
        <circle cx="438" cy="352" r="7" fill="#1F1810" />
        <circle cx="438" cy="352" r="3" fill="#5A4530" />
        {/* Headlight glint */}
        <circle cx="460" cy="338" r="2.5" fill="#F5D78A" />
      </g>

      {/* Right window */}
      <g>
        <rect x="720" y="120" width="180" height="240" rx="8" fill="#FBF6EC" stroke="#5A4530" strokeWidth="5" />
        <rect x="720" y="120" width="180" height="240" rx="6" fill="url(#sunset)" opacity="0.85" />
        <line x1="810" y1="120" x2="810" y2="360" stroke="#5A4530" strokeWidth="4" />
        <line x1="720" y1="240" x2="900" y2="240" stroke="#5A4530" strokeWidth="4" />
        <rect x="705" y="358" width="210" height="14" rx="3" fill="#7A5A40" />
        <path d="M 680 100 Q 690 240 685 370 Q 705 365 710 240 Q 705 110 680 100 Z" fill="#C5705D" opacity="0.85" className="animate-sway" style={{ animationDelay: "0.7s", transformOrigin: "top center" }} />
        <path d="M 940 100 Q 930 240 935 370 Q 915 365 910 240 Q 915 110 940 100 Z" fill="#C5705D" opacity="0.85" className="animate-sway" style={{ animationDelay: "2.2s", transformOrigin: "top center" }} />
        <rect x="670" y="98" width="260" height="6" rx="3" fill="#5A4530" />
        <ellipse cx="810" cy="240" rx="260" ry="200" fill="url(#windowglow)" />
      </g>

      {/* Dust motes */}
      <g>
        <circle cx="380" cy="200" r="2" fill="#F5D78A" opacity="0.7" className="animate-flutter" style={{ animationDuration: "18s" }} />
        <circle cx="450" cy="280" r="1.5" fill="#FBF6EC" opacity="0.6" className="animate-flutter" style={{ animationDuration: "22s", animationDelay: "3s" }} />
        <circle cx="780" cy="220" r="2" fill="#F5D78A" opacity="0.7" className="animate-flutter" style={{ animationDuration: "20s", animationDelay: "5s" }} />
        <circle cx="850" cy="300" r="1.5" fill="#FBF6EC" opacity="0.6" className="animate-flutter" style={{ animationDuration: "25s", animationDelay: "1s" }} />
        <circle cx="600" cy="180" r="1.5" fill="#F5D78A" opacity="0.5" className="animate-flutter" style={{ animationDuration: "28s", animationDelay: "7s" }} />
      </g>

      {/* === TIMELINE hotspot — wall calendar between windows === */}
      <g {...hot("timeline")}>
        <title>Timeline · what's coming up</title>
        {/* Nail */}
        <circle cx="610" cy="128" r="2" fill="#5A4530" />
        {/* Hanging string */}
        <path d="M 610 128 L 590 145 M 610 128 L 630 145" stroke="#5A4530" strokeWidth="1" />
        {/* Calendar body */}
        <rect x="548" y="142" width="124" height="138" rx="4" fill="#FBF6EC" stroke="#5A4530" strokeWidth="2" />
        {/* Red header */}
        <rect x="548" y="142" width="124" height="36" rx="4" fill="#C5705D" />
        <rect x="548" y="170" width="124" height="8" fill="#C5705D" />
        {/* MAY label */}
        <text x="610" y="167" textAnchor="middle" fontFamily="Fraunces, serif" fontSize="20" fontWeight="700" fill="#FBF6EC">MAY</text>
        {/* Day grid */}
        <g fontFamily="DM Sans, sans-serif" fontSize="9" fill="#3A3128" textAnchor="middle">
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <text key={`d${i}`} x={559 + i * 17} y="194">{["S","M","T","W","T","F","S"][i]}</text>
          ))}
          {Array.from({ length: 25 }, (_, i) => i + 1).map((d, i) => (
            <text key={`n${d}`} x={559 + (i % 7) * 17} y={210 + Math.floor(i / 7) * 14} fill="#7A6450">{d}</text>
          ))}
        </g>
        {/* Today circled (May 24) */}
        <circle cx="610" cy="252" r="9" fill="none" stroke="#C5705D" strokeWidth="2" />
        {/* Pinned reminder note */}
        <rect x="556" y="262" width="108" height="14" rx="2" fill="#F5D78A" opacity="0.85" />
        <text x="610" y="272" textAnchor="middle" fontFamily="Caveat, cursive" fontSize="11" fill="#5A4530">hydro due sat ✶</text>
      </g>

      {/* === Fireplace on the left wall === */}
      <g>
        <ellipse cx="110" cy="500" rx="220" ry="240" fill="url(#firelight)" className="animate-glow" />
        <rect x="20" y="340" width="180" height="280" rx="6" fill="#8B5A3F" stroke="#3A2820" strokeWidth="3" />
        <g stroke="#3A2820" strokeWidth="1" opacity="0.4">
          <line x1="20" y1="380" x2="200" y2="380" />
          <line x1="20" y1="420" x2="200" y2="420" />
          <line x1="20" y1="460" x2="200" y2="460" />
          <line x1="60" y1="340" x2="60" y2="380" />
          <line x1="120" y1="380" x2="120" y2="420" />
          <line x1="80" y1="420" x2="80" y2="460" />
          <line x1="150" y1="340" x2="150" y2="380" />
        </g>
        <rect x="0" y="332" width="220" height="16" rx="3" fill="#A47B5A" stroke="#3A2820" strokeWidth="2" />
        <rect x="50" y="430" width="120" height="170" rx="4" fill="#1A0F08" />
        <ellipse cx="110" cy="585" rx="55" ry="10" fill="#5A3520" />
        <rect x="65" y="570" width="90" height="14" rx="3" fill="#7A4828" />
        <rect x="75" y="555" width="70" height="12" rx="3" fill="#6B3F22" />
        <g className="animate-glow" style={{ animationDuration: "1.2s" }}>
          <path d="M 75 565 Q 85 510 95 540 Q 105 480 115 530 Q 125 490 135 545 Q 145 510 145 560 Q 110 575 75 565 Z" fill="#F5A352" />
        </g>
        <g className="animate-glow" style={{ animationDuration: "1.5s", animationDelay: "0.3s" }}>
          <path d="M 85 565 Q 95 525 105 550 Q 115 500 125 545 Q 135 515 138 560 Q 110 572 85 565 Z" fill="#F5D78A" />
        </g>
        <g className="animate-glow" style={{ animationDuration: "0.9s", animationDelay: "0.5s" }}>
          <path d="M 100 562 Q 108 535 115 555 Q 122 525 128 558 Q 110 568 100 562 Z" fill="#FBF6EC" opacity="0.85" />
        </g>
        {/* Small mantel plant */}
        <ellipse cx="60" cy="328" rx="14" ry="5" fill="#6B8E5A" />
        <path d="M 50 328 Q 48 310 60 305 Q 72 310 70 328 Z" fill="#7BA86A" />
        <path d="M 60 305 Q 55 290 50 295" stroke="#6B8E5A" strokeWidth="2" fill="none" />
        <path d="M 60 305 Q 65 288 72 296" stroke="#6B8E5A" strokeWidth="2" fill="none" />
      </g>

      {/* === FAMILY hotspot — picture frame cluster on wall above fireplace mantel === */}
      <g {...hot("family")}>
        <title>Family · birth certs & school records</title>
        {/* Frame 1 — top left, medium */}
        <rect x="20" y="135" width="62" height="78" rx="2" fill="#7A5A40" stroke="#3A2820" strokeWidth="1.5" />
        <rect x="24" y="139" width="54" height="70" rx="1" fill="#FBF6EC" />
        <circle cx="51" cy="166" r="10" fill="#E8A872" />
        <path d="M 32 209 Q 51 188 70 209 Z" fill="#A78BCC" />
        {/* Frame 2 — top right, larger */}
        <rect x="100" y="120" width="78" height="96" rx="2" fill="#5A4530" stroke="#3A2820" strokeWidth="1.5" />
        <rect x="104" y="124" width="70" height="88" rx="1" fill="#FBF6EC" />
        <circle cx="125" cy="158" r="8" fill="#7BA7C9" />
        <circle cx="153" cy="158" r="8" fill="#A78BCC" />
        <circle cx="139" cy="178" r="6" fill="#E8A5B8" />
        <path d="M 109 212 Q 139 188 169 212 Z" fill="#6B8E5A" />
        {/* Frame 3 — bottom, small */}
        <rect x="40" y="232" width="58" height="64" rx="2" fill="#7A5A40" stroke="#3A2820" strokeWidth="1.5" />
        <rect x="44" y="236" width="50" height="56" rx="1" fill="#FBF6EC" />
        <text x="69" y="270" textAnchor="middle" fontFamily="Caveat, cursive" fontSize="16" fill="#C5705D">♡</text>
        {/* Frame 4 — small heart frame top right */}
        <rect x="155" y="225" width="44" height="50" rx="2" fill="#5A4530" stroke="#3A2820" strokeWidth="1.5" />
        <rect x="158" y="228" width="38" height="44" rx="1" fill="#FBF6EC" />
        <circle cx="177" cy="247" r="7" fill="#8FB87A" />
        <path d="M 167 272 Q 177 258 187 272 Z" fill="#D4A857" />
      </g>

      {/* === MEDICAL hotspot — small medicine bottle on the mantel shelf === */}
      <g {...hot("medical")}>
        <title>Medical · vaccinations & prescriptions</title>
        {/* Bottle body (amber) */}
        <rect x="92" y="308" width="22" height="24" rx="2" fill="#C77D3D" stroke="#5A2810" strokeWidth="1.2" />
        {/* Cap (white) */}
        <rect x="90" y="302" width="26" height="8" rx="1.5" fill="#FBF6EC" stroke="#5A4530" strokeWidth="1" />
        {/* Label (cream stripe) */}
        <rect x="93" y="315" width="20" height="12" rx="1" fill="#FBF6EC" opacity="0.95" />
        <text x="103" y="324" textAnchor="middle" fontFamily="DM Sans, sans-serif" fontSize="7" fontWeight="700" fill="#C5705D">℞</text>
      </g>

      {/* === CABINET hotspot — wood file cabinet on floor between fireplace and left window === */}
      <g {...hot("cabinet")}>
        <title>IDs · Insurance · Housing</title>
        {/* Cabinet body */}
        <rect x="212" y="420" width="128" height="170" rx="4" fill="url(#wood)" stroke="#3A2820" strokeWidth="2" />
        {/* Top shelf */}
        <rect x="208" y="412" width="136" height="10" rx="2" fill="#8B6F4E" stroke="#3A2820" strokeWidth="1.5" />
        {/* Drawer 1 */}
        <rect x="220" y="432" width="112" height="46" rx="2" fill="#9C7A5A" stroke="#3A2820" strokeWidth="1.2" />
        <rect x="262" y="450" width="28" height="5" rx="2" fill="#D4A857" stroke="#5A4530" strokeWidth="0.8" />
        {/* Drawer 2 */}
        <rect x="220" y="484" width="112" height="46" rx="2" fill="#9C7A5A" stroke="#3A2820" strokeWidth="1.2" />
        <rect x="262" y="502" width="28" height="5" rx="2" fill="#D4A857" stroke="#5A4530" strokeWidth="0.8" />
        {/* Drawer 3 */}
        <rect x="220" y="536" width="112" height="46" rx="2" fill="#9C7A5A" stroke="#3A2820" strokeWidth="1.2" />
        <rect x="262" y="554" width="28" height="5" rx="2" fill="#D4A857" stroke="#5A4530" strokeWidth="0.8" />
        {/* Tiny label tag on top drawer */}
        <rect x="226" y="438" width="20" height="10" rx="1" fill="#FBF6EC" stroke="#7A6450" strokeWidth="0.6" />
        <line x1="229" y1="443" x2="243" y2="443" stroke="#7A6450" strokeWidth="0.6" />
        {/* Tiny pot on top */}
        <ellipse cx="306" cy="412" rx="10" ry="3" fill="#C5705D" />
        <path d="M 300 412 Q 300 400 306 396 Q 312 400 312 412 Z" fill="#C5705D" />
        <path d="M 306 396 Q 300 382 295 388" stroke="#6B8E5A" strokeWidth="1.5" fill="none" />
        <path d="M 306 396 Q 312 380 318 386" stroke="#6B8E5A" strokeWidth="1.5" fill="none" />
      </g>

      {/* === Right side: side table with candle === */}
      <g>
        <rect x="1040" y="500" width="100" height="14" rx="3" fill="#7A5A40" stroke="#3A2820" strokeWidth="2" />
        <rect x="1050" y="514" width="8" height="80" fill="#7A5A40" />
        <rect x="1122" y="514" width="8" height="80" fill="#7A5A40" />
        {/* Candle */}
        <rect x="1045" y="468" width="14" height="32" rx="2" fill="#FBF6EC" stroke="#3A2820" strokeWidth="1.5" />
        <rect x="1047" y="498" width="10" height="3" fill="#7A5A40" />
        <g className="animate-glow" style={{ animationDuration: "1.4s" }}>
          <path d="M 1048 470 Q 1052 458 1056 470 Q 1056 462 1052 452 Q 1048 462 1048 470 Z" fill="#F5A352" />
          <path d="M 1050 468 Q 1052 460 1054 468 Q 1054 462 1052 456 Q 1050 462 1050 468 Z" fill="#F5D78A" />
        </g>
      </g>

      {/* === BILLS hotspot — small envelope stack on the side table === */}
      <g {...hot("bills")}>
        <title>Bills · shared expenses</title>
        {/* Bottom envelope */}
        <rect x="1078" y="490" width="56" height="14" rx="1.5" fill="#FBF6EC" stroke="#5A4530" strokeWidth="1" transform="rotate(-3 1106 497)" />
        {/* Middle envelope */}
        <rect x="1080" y="482" width="56" height="14" rx="1.5" fill="#F5D78A" stroke="#5A4530" strokeWidth="1" transform="rotate(2 1108 489)" />
        <path d="M 1080 482 L 1108 491 L 1136 482" stroke="#5A4530" strokeWidth="0.8" fill="none" transform="rotate(2 1108 489)" />
        {/* Top envelope with red stripe (urgent) */}
        <rect x="1078" y="473" width="56" height="14" rx="1.5" fill="#FBF6EC" stroke="#5A4530" strokeWidth="1" transform="rotate(-1 1106 480)" />
        <rect x="1078" y="473" width="6" height="14" fill="#C5705D" transform="rotate(-1 1106 480)" />
        <path d="M 1078 473 L 1106 482 L 1134 473" stroke="#5A4530" strokeWidth="0.8" fill="none" transform="rotate(-1 1106 480)" />
      </g>

      {/* === FINANCIAL hotspot — wall safe on the back wall right of right window === */}
      <g {...hot("financial")}>
        <title>Financial · banks & taxes</title>
        {/* Mounting plaque (gold) */}
        <rect x="918" y="398" width="124" height="104" rx="3" fill="#D4A857" opacity="0.55" />
        {/* Safe body */}
        <rect x="930" y="410" width="100" height="80" rx="3" fill="url(#steel)" stroke="#1A1410" strokeWidth="2" />
        {/* Inner panel */}
        <rect x="940" y="420" width="80" height="60" rx="2" fill="#3A3530" stroke="#1A1410" strokeWidth="1" />
        {/* Combination dial */}
        <circle cx="976" cy="448" r="14" fill="#7A6450" stroke="#1A1410" strokeWidth="1.5" />
        <circle cx="976" cy="448" r="10" fill="#5A4530" />
        <line x1="976" y1="438" x2="976" y2="448" stroke="#D4A857" strokeWidth="1.8" />
        {/* Tick marks */}
        <g stroke="#D4A857" strokeWidth="0.7">
          <line x1="976" y1="436" x2="976" y2="438" />
          <line x1="988" y1="448" x2="990" y2="448" />
          <line x1="976" y1="460" x2="976" y2="458" />
          <line x1="962" y1="448" x2="964" y2="448" />
        </g>
        {/* Tiny handle */}
        <rect x="1008" y="445" width="10" height="6" rx="1.5" fill="#7A6450" stroke="#1A1410" strokeWidth="0.8" />
      </g>

      {/* === Soft rug under center === */}
      <ellipse cx="600" cy="700" rx="420" ry="60" fill="#C5705D" opacity="0.55" />
      <ellipse cx="600" cy="700" rx="380" ry="48" fill="#D89B7A" opacity="0.5" />
      <ellipse cx="600" cy="700" rx="340" ry="38" fill="#E8C9A5" opacity="0.4" />
      <g stroke="#8B5A3F" strokeWidth="1.5" opacity="0.5">
        <line x1="200" y1="700" x2="195" y2="712" />
        <line x1="220" y1="704" x2="215" y2="716" />
        <line x1="980" y1="700" x2="985" y2="712" />
        <line x1="1000" y1="704" x2="1005" y2="716" />
      </g>

      {/* === Couches === */}
      <g>
        <path d="M 760 720 Q 760 660 820 660 L 1140 660 Q 1200 660 1200 720 L 1200 800 L 760 800 Z" fill="#8B6F4E" />
        <path d="M 770 715 Q 970 705 1190 715" stroke="#5A4530" strokeWidth="2" fill="none" opacity="0.5" />
        <rect x="800" y="685" width="55" height="40" rx="8" fill="#C5705D" transform="rotate(-6 827 705)" />
        <rect x="870" y="690" width="50" height="38" rx="8" fill="#6B8E5A" transform="rotate(4 895 709)" />
      </g>
      <g>
        <path d="M 0 720 Q 0 660 60 660 L 220 660 Q 280 660 280 720 L 280 800 L 0 800 Z" fill="#8B6F4E" />
        <path d="M 10 715 Q 140 705 270 715" stroke="#5A4530" strokeWidth="2" fill="none" opacity="0.5" />
        <rect x="80" y="685" width="50" height="38" rx="8" fill="#D4A857" transform="rotate(5 105 704)" />
      </g>

      {/* === UTILITIES hotspot — floor lamp (the "light bulb") === */}
      <g {...hot("utilities")}>
        <title>Utilities · hydro, internet, phone</title>
        <rect x="950" y="380" width="4" height="280" fill="#5A4530" />
        <path d="M 920 380 L 984 380 L 970 340 L 934 340 Z" fill="#D4A857" stroke="#5A4530" strokeWidth="2" />
        <ellipse cx="952" cy="382" rx="40" ry="6" fill="#F5D78A" opacity="0.6" className="animate-glow" />
        {/* Subtle bulb glow ring (visual cue this is interactive) */}
        <circle cx="952" cy="362" r="22" fill="none" stroke="#F5D78A" strokeWidth="1.2" opacity="0.35" />
      </g>

      {/* === BULLETIN hotspot — corkboard on right side wall between window and door === */}
      <g {...hot("bulletin")}>
        <title>Bulletin Board · today, this week, this month</title>
        {/* Cork board */}
        <rect x="918" y="100" width="120" height="92" rx="4" fill="#C49870" stroke="#5A3520" strokeWidth="3" />
        {/* Cork texture dots */}
        <g fill="#8B5A3F" opacity="0.35">
          {[0,1,2,3,4,5,6,7].map((i) => (
            <circle key={`ck-${i}`} cx={928 + (i % 4) * 27} cy={114 + Math.floor(i / 4) * 30} r="1.2" />
          ))}
        </g>
        {/* Pinned note 1 — yellow sticky */}
        <g transform="rotate(-4 950 130)">
          <rect x="930" y="118" width="44" height="32" fill="#F5D78A" stroke="#5A4530" strokeWidth="1" />
          <text x="952" y="134" textAnchor="middle" fontFamily="Caveat, cursive" fontSize="10" fill="#5A4530">today</text>
          <text x="952" y="146" textAnchor="middle" fontFamily="Caveat, cursive" fontSize="9" fill="#5A4530">3 things</text>
          <circle cx="952" cy="120" r="2" fill="#C5705D" />
        </g>
        {/* Pinned note 2 — pink */}
        <g transform="rotate(6 1000 162)">
          <rect x="982" y="150" width="40" height="30" fill="#E8A5B8" stroke="#5A4530" strokeWidth="1" />
          <text x="1002" y="166" textAnchor="middle" fontFamily="Caveat, cursive" fontSize="9" fill="#5A4530">this week</text>
          <circle cx="1002" cy="152" r="2" fill="#5A4530" />
        </g>
        {/* Pinned photo — green sticky */}
        <g transform="rotate(-2 990 128)">
          <rect x="975" y="120" width="34" height="22" fill="#9CB89A" stroke="#5A4530" strokeWidth="1" />
          <text x="992" y="134" textAnchor="middle" fontFamily="Caveat, cursive" fontSize="9" fill="#5A4530">soon</text>
          <circle cx="992" cy="122" r="2" fill="#3A2820" />
        </g>
        {/* Header strip */}
        <rect x="918" y="100" width="120" height="14" fill="#5A3520" />
        <text x="978" y="111" textAnchor="middle" fontFamily="Caveat, cursive" fontSize="11" fontWeight="600" fill="#FBF6EC">📌 board</text>
      </g>

      {/* Vignette */}
      <radialGradient id="vignette" cx="50%" cy="50%" r="70%">
        <stop offset="60%" stopColor="rgba(58, 49, 40, 0)" />
        <stop offset="100%" stopColor="rgba(58, 49, 40, 0.35)" />
      </radialGradient>
      <rect x="0" y="0" width="1200" height="800" fill="url(#vignette)" pointerEvents="none" />
    </svg>
  );
}
