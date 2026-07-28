import { useEffect, useState } from "react";

// Big center-stage Hearth — a round flame character with blinking eyes,
// breathing pulse, idle bob, and an AC-style "click to talk" prompt above
// when not currently in dialogue.
//
// Props:
//   size      - px width/height of the SVG
//   onClick   - called when the character is clicked
//   talking   - when true, the "💬 click to talk" prompt is hidden
//   butler    - when true, render bow tie + tuxedo collar
export default function BigEmber({ size = 220, onClick, talking = false, butler = false }) {
  const [blink, setBlink] = useState(false);
  const [lookAt, setLookAt] = useState({ x: 0, y: 0 });

  // Blink every 3-5 seconds, ~120ms each
  useEffect(() => {
    let timer;
    const scheduleNext = () => {
      const wait = 3000 + Math.random() * 2200;
      timer = setTimeout(() => {
        setBlink(true);
        setTimeout(() => {
          setBlink(false);
          scheduleNext();
        }, 130);
      }, wait);
    };
    scheduleNext();
    return () => clearTimeout(timer);
  }, []);

  // Eyes follow the cursor subtly
  useEffect(() => {
    const handler = (e) => {
      const cx = window.innerWidth / 2;
      const cy = window.innerHeight / 2;
      const dx = (e.clientX - cx) / window.innerWidth;
      const dy = (e.clientY - cy) / window.innerHeight;
      setLookAt({ x: Math.max(-1, Math.min(1, dx * 2)), y: Math.max(-1, Math.min(1, dy * 2)) });
    };
    window.addEventListener("mousemove", handler);
    return () => window.removeEventListener("mousemove", handler);
  }, []);

  const eyeOffsetX = lookAt.x * 2.2;
  const eyeOffsetY = lookAt.y * 1.6;

  return (
    <div className="relative" style={{ width: size, height: size }}>
      {/* Outer warm halo */}
      <div
        className="absolute inset-0 rounded-full animate-glow"
        style={{
          background: "radial-gradient(circle, rgba(245, 200, 130, 0.55) 0%, rgba(245, 168, 87, 0.25) 40%, transparent 70%)",
          transform: "scale(1.8)",
          animationDuration: "3s",
        }}
      />
      <div
        className="absolute inset-0 rounded-full animate-glow"
        style={{
          background: "radial-gradient(circle, rgba(245, 215, 138, 0.7) 0%, transparent 65%)",
          transform: "scale(1.3)",
          animationDuration: "2s",
          animationDelay: "0.5s",
        }}
      />

      {/* Idle bob */}
      <div className="absolute inset-0 animate-idle-bob">
        {/* Breathing pulse */}
        <div
          className="absolute inset-0 flex items-center justify-center"
          style={{ animation: "hearth-breathe 2s ease-in-out infinite" }}
        >
          <button
            onClick={onClick}
            aria-label="Talk to Hearth"
            className="relative transition-transform duration-200 hover:scale-105 active:scale-95 focus:outline-none"
            style={{ width: size, height: size, cursor: "pointer", background: "transparent", border: "none", padding: 0 }}
          >
            <svg viewBox="0 0 200 200" width={size} height={size}>
              <defs>
                <radialGradient id="emberbody" cx="50%" cy="60%" r="55%">
                  <stop offset="0%" stopColor="#F5D78A" />
                  <stop offset="45%" stopColor="#E8A872" />
                  <stop offset="80%" stopColor="#C5705D" />
                  <stop offset="100%" stopColor="#A04A38" />
                </radialGradient>
                <radialGradient id="embershine" cx="35%" cy="35%" r="30%">
                  <stop offset="0%" stopColor="rgba(255, 250, 220, 0.85)" />
                  <stop offset="100%" stopColor="rgba(255, 250, 220, 0)" />
                </radialGradient>
              </defs>

              {/* Floor shadow */}
              <ellipse cx="100" cy="186" rx="52" ry="7" fill="rgba(58, 30, 20, 0.32)" />

              {/* Flame body */}
              <path
                d="M 100 25
                   C 75 45, 60 70, 60 105
                   C 60 140, 78 175, 100 178
                   C 122 175, 140 140, 140 105
                   C 140 88, 134 75, 124 65
                   C 119 73, 113 76, 108 72
                   C 104 68, 106 56, 110 45
                   C 108 35, 104 28, 100 25 Z"
                fill="url(#emberbody)"
                stroke="#7A3525"
                strokeWidth="3"
                strokeLinejoin="round"
              />

              {/* Inner highlight shine */}
              <ellipse cx="82" cy="88" rx="22" ry="32" fill="url(#embershine)" />

              {/* Tiny floating hearth sparks */}
              <g className="animate-glow" style={{ animationDuration: "1.8s" }}>
                <circle cx="58" cy="48" r="1.6" fill="#F5D78A" opacity="0.9" />
                <circle cx="146" cy="58" r="1.4" fill="#F5D78A" opacity="0.8" />
                <circle cx="50" cy="90" r="1.2" fill="#F5D78A" opacity="0.7" />
              </g>

              {/* Stubby arm mitts (AC-villager style) */}
              <ellipse cx="56" cy="135" rx="9" ry="11" fill="#F5D78A" stroke="#7A3525" strokeWidth="2.5" />
              <ellipse cx="144" cy="135" rx="9" ry="11" fill="#F5D78A" stroke="#7A3525" strokeWidth="2.5" />

              {/* Cheeks */}
              <circle cx="78" cy="128" r="7.5" fill="#F58A6A" opacity="0.65" />
              <circle cx="122" cy="128" r="7.5" fill="#F58A6A" opacity="0.65" />

              {/* Eyes — blink toggles between circle and line */}
              <g>
                {blink ? (
                  <>
                    <path d="M 76 115 Q 84 119 92 115" stroke="#3A2820" strokeWidth="3.5" fill="none" strokeLinecap="round" />
                    <path d="M 108 115 Q 116 119 124 115" stroke="#3A2820" strokeWidth="3.5" fill="none" strokeLinecap="round" />
                  </>
                ) : (
                  <>
                    <circle cx={84 + eyeOffsetX} cy={115 + eyeOffsetY} r="9.5" fill="#3A2820" />
                    <circle cx={116 + eyeOffsetX} cy={115 + eyeOffsetY} r="9.5" fill="#3A2820" />
                    <circle cx={86 + eyeOffsetX} cy={112 + eyeOffsetY} r="3.2" fill="#FBF6EC" />
                    <circle cx={118 + eyeOffsetX} cy={112 + eyeOffsetY} r="3.2" fill="#FBF6EC" />
                    <circle cx={82 + eyeOffsetX} cy={118 + eyeOffsetY} r="1.6" fill="#FBF6EC" opacity="0.7" />
                    <circle cx={114 + eyeOffsetX} cy={118 + eyeOffsetY} r="1.6" fill="#FBF6EC" opacity="0.7" />
                  </>
                )}
              </g>

              {/* Mouth — open/closed depending on talking */}
              {talking ? (
                <ellipse cx="100" cy="142" rx="6" ry="4.5" fill="#3A2820" />
              ) : (
                <path
                  d="M 91 138 Q 100 147 109 138"
                  stroke="#3A2820"
                  strokeWidth="3"
                  fill="none"
                  strokeLinecap="round"
                />
              )}

              {/* Butler outfit — tuxedo collar + bow tie */}
              {butler && (
                <g>
                  {/* White tuxedo collar (two arcs forming a V under the chin) */}
                  <path
                    d="M 80 154 L 100 168 L 120 154 L 116 162 L 100 174 L 84 162 Z"
                    fill="#FBF6EC"
                    stroke="#3A2820"
                    strokeWidth="1.8"
                    strokeLinejoin="round"
                  />
                  {/* Bow tie — two triangles meeting at a center knot */}
                  <path
                    d="M 78 168 L 96 162 L 96 178 Z"
                    fill="#2A2520"
                    stroke="#1A1410"
                    strokeWidth="1.5"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M 122 168 L 104 162 L 104 178 Z"
                    fill="#2A2520"
                    stroke="#1A1410"
                    strokeWidth="1.5"
                    strokeLinejoin="round"
                  />
                  <rect x="96" y="164" width="8" height="12" rx="1.5" fill="#1A1410" stroke="#1A1410" strokeWidth="1" />
                  {/* Tiny shine on the bow knot */}
                  <rect x="97.5" y="166" width="2" height="3" fill="#5A4530" opacity="0.7" />
                </g>
              )}
            </svg>
          </button>
        </div>
      </div>

      <style>{`
        @keyframes hearth-breathe {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.04); }
        }
      `}</style>
    </div>
  );
}
