// Reusable SVG cottage illustration with chimney smoke, garden, lit windows
export default function HouseIllustration({
  color = "#C5705D",
  smoke = true,
  garden = "bloom",
  size = 200,
  windowsLit = [true, true, true],
  decorations = [],
  className = "",
}) {
  return (
    <svg viewBox="0 0 200 200" width={size} height={size} className={className}>
      {/* Smoke */}
      {smoke && (
        <g>
          <circle cx="60" cy="48" r="7" fill="#E8DDC8" opacity="0.5" className="animate-smoke" style={{ animationDelay: "0s" }} />
          <circle cx="60" cy="48" r="9" fill="#E8DDC8" opacity="0.4" className="animate-smoke" style={{ animationDelay: "1s" }} />
          <circle cx="60" cy="48" r="6" fill="#E8DDC8" opacity="0.5" className="animate-smoke" style={{ animationDelay: "2s" }} />
        </g>
      )}

      {/* Roof */}
      <path d="M 30 95 L 100 50 L 170 95 Z" fill={color} stroke="#3A3128" strokeWidth="2" strokeLinejoin="round" opacity="0.92" />
      {/* Chimney */}
      <rect x="55" y="60" width="14" height="22" fill={color} stroke="#3A3128" strokeWidth="2" rx="1" />
      <rect x="53" y="58" width="18" height="5" fill="#7A6450" stroke="#3A3128" strokeWidth="2" rx="1" />

      {/* House body */}
      <rect x="45" y="95" width="110" height="75" fill="#FBF6EC" stroke="#3A3128" strokeWidth="2" rx="3" />

      {/* Door */}
      <rect x="88" y="125" width="24" height="45" fill="#7A6450" stroke="#3A3128" strokeWidth="2" rx="3" />
      <circle cx="106" cy="148" r="1.5" fill="#D4A857" />
      {/* Doormat */}
      <rect x="84" y="168" width="32" height="3" fill="#6B8E5A" rx="1" />

      {/* Left window */}
      <rect x="58" y="110" width="20" height="20" fill={windowsLit[0] ? "#F5D78A" : "#3A3128"} stroke="#3A3128" strokeWidth="2" rx="2" opacity={windowsLit[0] ? 1 : 0.6} className={windowsLit[0] ? "animate-glow" : ""} />
      <line x1="68" y1="110" x2="68" y2="130" stroke="#3A3128" strokeWidth="1" />
      <line x1="58" y1="120" x2="78" y2="120" stroke="#3A3128" strokeWidth="1" />

      {/* Right window */}
      <rect x="122" y="110" width="20" height="20" fill={windowsLit[1] ? "#F5D78A" : "#3A3128"} stroke="#3A3128" strokeWidth="2" rx="2" opacity={windowsLit[1] ? 1 : 0.6} className={windowsLit[1] ? "animate-glow" : ""} />
      <line x1="132" y1="110" x2="132" y2="130" stroke="#3A3128" strokeWidth="1" />
      <line x1="122" y1="120" x2="142" y2="120" stroke="#3A3128" strokeWidth="1" />

      {/* Upstairs window */}
      <rect x="90" y="73" width="20" height="14" fill={windowsLit[2] ? "#F5D78A" : "#3A3128"} stroke="#3A3128" strokeWidth="2" rx="2" opacity={windowsLit[2] ? 1 : 0.6} className={windowsLit[2] ? "animate-glow" : ""} />

      {/* Ground */}
      <rect x="0" y="170" width="200" height="30" fill="#A8C088" />

      {/* Garden */}
      {garden === "bloom" && (
        <g>
          <circle cx="35" cy="178" r="3" fill="#E8A5B8" />
          <circle cx="42" cy="182" r="2.5" fill="#D4A857" />
          <circle cx="160" cy="180" r="3" fill="#C5705D" />
          <circle cx="168" cy="183" r="2.5" fill="#E8A5B8" />
          <circle cx="28" cy="184" r="2" fill="#A78BCC" />
        </g>
      )}
      {garden === "wilting" && (
        <g opacity="0.5">
          <circle cx="35" cy="184" r="2" fill="#7A6450" />
          <circle cx="160" cy="185" r="2" fill="#7A6450" />
        </g>
      )}
      {garden === "lively" && (
        <g>
          <circle cx="30" cy="178" r="3" fill="#A78BCC" />
          <circle cx="38" cy="183" r="2" fill="#D4A857" />
          <circle cx="160" cy="178" r="3" fill="#E8A5B8" />
          <circle cx="168" cy="183" r="2.5" fill="#C5705D" />
          <text x="22" y="174" fontSize="10">🎉</text>
        </g>
      )}

      {/* Tree */}
      <rect x="13" y="155" width="4" height="20" fill="#7A6450" />
      <circle cx="15" cy="153" r="10" fill="#6B8E5A" className="animate-sway" />

      {/* Decorations */}
      {decorations.includes("bird-feeder") && (
        <g>
          <line x1="180" y1="155" x2="180" y2="175" stroke="#7A6450" strokeWidth="2" />
          <rect x="174" y="150" width="12" height="6" fill="#D4A857" stroke="#3A3128" strokeWidth="1" rx="1" />
        </g>
      )}
      {decorations.includes("string-lights") && (
        <g>
          <path d="M 45 95 Q 100 85 155 95" stroke="#D4A857" strokeWidth="1" fill="none" />
          <circle cx="65" cy="92" r="1.5" fill="#F5D78A" />
          <circle cx="85" cy="89" r="1.5" fill="#E8A5B8" />
          <circle cx="115" cy="89" r="1.5" fill="#F5D78A" />
          <circle cx="135" cy="92" r="1.5" fill="#A78BCC" />
        </g>
      )}
    </svg>
  );
}