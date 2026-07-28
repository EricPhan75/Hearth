// Little standing figurine — full-body illustrated character (Animal Crossing-ish)
// Uses member.color for outfit and a soft palette per role/relation.
import { useEffect, useState } from "react";

const HAIR_PALETTE = {
  sarah: { hair: "#3A2820", skin: "#E8C9A5", accent: "#A78BCC" }, // mom
  david: { hair: "#2B1F18", skin: "#D9B58A", accent: "#7BA7C9" }, // dad
  emma: { hair: "#5A3520", skin: "#F0D5B0", accent: "#E8A5B8" },  // teen
  alex: { hair: "#7A4828", skin: "#E0BD95", accent: "#8FB87A" },  // roommate
};

function useBlink(initialDelay) {
  const [blink, setBlink] = useState(false);
  useEffect(() => {
    let timer;
    let mounted = true;
    const schedule = (delay) => {
      timer = setTimeout(() => {
        if (!mounted) return;
        setBlink(true);
        setTimeout(() => {
          if (!mounted) return;
          setBlink(false);
          schedule(2500 + Math.random() * 2200);
        }, 120);
      }, delay);
    };
    schedule(initialDelay);
    return () => {
      mounted = false;
      clearTimeout(timer);
    };
  }, [initialDelay]);
  return blink;
}

const BLINK_OFFSETS = { sarah: 2300, david: 0, emma: 1100, alex: 3700 };

export default function Figurine({ member, size = 80, active = false, onClick, label }) {
  const blink = useBlink(BLINK_OFFSETS[member?.id] ?? 1500);
  if (!member) return null;
  const palette = HAIR_PALETTE[member.id] || { hair: "#3A2820", skin: "#E8C9A5", accent: member.color };
  const outfit = member.color;

  // Slight per-character pose tweaks
  const isTeen = member.id === "emma";
  const isDad = member.id === "david";

  return (
    <button
      onClick={onClick}
      className={`group relative flex flex-col items-center transition-all duration-300 hover:-translate-y-1 ${active ? "scale-105" : ""}`}
      style={{ width: size }}
    >
      {/* Glow pad under feet when active */}
      <div
        className="absolute bottom-1 left-1/2 -translate-x-1/2 rounded-full transition-opacity"
        style={{
          width: size * 0.85,
          height: size * 0.18,
          background: active
            ? "radial-gradient(ellipse, rgba(245, 215, 138, 0.85) 0%, rgba(245, 215, 138, 0) 70%)"
            : "radial-gradient(ellipse, rgba(58, 30, 20, 0.35) 0%, rgba(58, 30, 20, 0) 70%)",
        }}
      />

      <svg viewBox="0 0 80 110" width={size} height={size * 1.375} style={{ overflow: "visible" }}>
        {/* === Legs === */}
        <g>
          {/* Left leg */}
          <rect x="32" y="78" width="7" height="20" rx="3" fill={isDad ? "#3A2820" : "#5A4530"} />
          {/* Right leg */}
          <rect x="41" y="78" width="7" height="20" rx="3" fill={isDad ? "#3A2820" : "#5A4530"} />
          {/* Shoes */}
          <ellipse cx="35.5" cy="99" rx="6" ry="3" fill="#2B1F18" />
          <ellipse cx="44.5" cy="99" rx="6" ry="3" fill="#2B1F18" />
        </g>

        {/* === Torso / outfit === */}
        <g>
          {/* Body */}
          <path
            d={`M 26 50
                Q 26 46 30 45
                L 50 45
                Q 54 46 54 50
                L 56 80
                Q 56 84 52 84
                L 28 84
                Q 24 84 24 80 Z`}
            fill={outfit}
            stroke="#3A2820"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          {/* Outfit detail - little collar/v-neck */}
          <path d="M 36 46 Q 40 52 44 46" fill={palette.skin} stroke="#3A2820" strokeWidth="1" />
          {/* Sleeve hint */}
          <ellipse cx="25" cy="55" rx="5" ry="7" fill={outfit} stroke="#3A2820" strokeWidth="1.5" />
          <ellipse cx="55" cy="55" rx="5" ry="7" fill={outfit} stroke="#3A2820" strokeWidth="1.5" />
          {/* Arms (skin) */}
          <ellipse cx="24" cy="68" rx="4.5" ry="6" fill={palette.skin} stroke="#3A2820" strokeWidth="1.2" />
          <ellipse cx="56" cy="68" rx="4.5" ry="6" fill={palette.skin} stroke="#3A2820" strokeWidth="1.2" />
        </g>

        {/* === Head === */}
        <g>
          {/* Neck */}
          <rect x="36" y="40" width="8" height="6" fill={palette.skin} stroke="#3A2820" strokeWidth="1" />
          {/* Face */}
          <ellipse cx="40" cy="30" rx="13" ry="14" fill={palette.skin} stroke="#3A2820" strokeWidth="1.8" />

          {/* Hair - varies per character */}
          {member.id === "sarah" && (
            // Long hair, parted
            <g>
              <path d="M 27 28 Q 26 16 40 14 Q 54 16 53 28 Q 54 22 51 19 Q 48 22 40 21 Q 32 22 29 19 Q 26 22 27 28 Z" fill={palette.hair} stroke="#2B1F18" strokeWidth="1.2" />
              <path d="M 27 28 Q 26 42 30 50 L 28 50 Q 24 42 26 28 Z" fill={palette.hair} />
              <path d="M 53 28 Q 54 42 50 50 L 52 50 Q 56 42 54 28 Z" fill={palette.hair} />
              {/* Little flower */}
              <circle cx="50" cy="20" r="2" fill="#E8A5B8" />
              <circle cx="50" cy="20" r="0.8" fill="#D4A857" />
            </g>
          )}
          {member.id === "david" && (
            // Short hair, neat
            <g>
              <path d="M 27 28 Q 27 16 40 14 Q 53 16 53 28 Q 53 22 49 20 Q 46 23 40 22 Q 34 23 31 20 Q 27 22 27 28 Z" fill={palette.hair} stroke="#2B1F18" strokeWidth="1.2" />
              {/* Glasses */}
              <circle cx="35" cy="30" r="3.2" fill="none" stroke="#3A2820" strokeWidth="1.2" />
              <circle cx="45" cy="30" r="3.2" fill="none" stroke="#3A2820" strokeWidth="1.2" />
              <line x1="38" y1="30" x2="42" y2="30" stroke="#3A2820" strokeWidth="1.2" />
            </g>
          )}
          {member.id === "emma" && (
            // Pigtails / messy bun + bangs
            <g>
              <path d="M 27 28 Q 26 14 40 13 Q 54 14 53 28 Q 54 23 50 20 Q 46 25 40 24 Q 34 25 30 20 Q 26 23 27 28 Z" fill={palette.hair} stroke="#2B1F18" strokeWidth="1.2" />
              {/* Bangs */}
              <path d="M 30 22 Q 35 28 40 24 Q 45 28 50 22 Q 50 27 40 28 Q 30 27 30 22 Z" fill={palette.hair} />
              {/* Bun on top */}
              <circle cx="40" cy="11" r="4" fill={palette.hair} stroke="#2B1F18" strokeWidth="1.2" />
              {/* Hair tie color */}
              <circle cx="40" cy="11" r="2" fill={palette.accent} opacity="0.7" />
            </g>
          )}
          {member.id === "alex" && (
            // Beanie/curly
            <g>
              <path d="M 26 26 Q 26 14 40 13 Q 54 14 54 26 L 54 30 Q 40 32 26 30 Z" fill={palette.accent} stroke="#2B1F18" strokeWidth="1.2" />
              {/* Beanie cuff */}
              <rect x="26" y="27" width="28" height="4" fill={palette.accent} stroke="#2B1F18" strokeWidth="1" />
              {/* Pom */}
              <circle cx="40" cy="11" r="3" fill={palette.hair} />
              {/* Hair peek */}
              <path d="M 28 30 Q 30 34 33 32" stroke={palette.hair} strokeWidth="1.5" fill="none" />
              <path d="M 52 30 Q 50 34 47 32" stroke={palette.hair} strokeWidth="1.5" fill="none" />
            </g>
          )}

          {/* Cheeks */}
          <circle cx="32" cy="34" r="2" fill="#F58A6A" opacity="0.55" />
          <circle cx="48" cy="34" r="2" fill="#F58A6A" opacity="0.55" />

          {/* Eyes — blink-aware */}
          {member.id === "david" ? (
            // Dad's eyes hide behind glasses; just dots, no blink
            <g>
              <circle cx="35" cy="30" r="1.3" fill="#3A2820" />
              <circle cx="45" cy="30" r="1.3" fill="#3A2820" />
            </g>
          ) : blink ? (
            <g>
              <path d="M 33 30 Q 35 31.4 37 30" stroke="#3A2820" strokeWidth="1.2" fill="none" strokeLinecap="round" />
              <path d="M 43 30 Q 45 31.4 47 30" stroke="#3A2820" strokeWidth="1.2" fill="none" strokeLinecap="round" />
            </g>
          ) : (
            <g>
              <ellipse cx="35" cy="30" rx="1.6" ry="2.2" fill="#3A2820" />
              <ellipse cx="45" cy="30" rx="1.6" ry="2.2" fill="#3A2820" />
              <circle cx="35.5" cy="29" r="0.6" fill="#FBF6EC" />
              <circle cx="45.5" cy="29" r="0.6" fill="#FBF6EC" />
            </g>
          )}

          {/* Mouth - little smile */}
          <path d="M 37 36 Q 40 38.5 43 36" stroke="#3A2820" strokeWidth="1.2" fill="none" strokeLinecap="round" />
        </g>
      </svg>

      {/* Active ring indicator */}
      {active && (
        <div
          className="absolute -bottom-1 left-1/2 -translate-x-1/2 rounded-full"
          style={{
            width: size * 0.75,
            height: size * 0.12,
            border: "2px solid #F5D78A",
            boxShadow: "0 0 12px rgba(245, 215, 138, 0.8)",
          }}
        />
      )}

      {/* Hover/active tooltip */}
      <div
        className={`absolute -bottom-7 whitespace-nowrap text-[11px] font-hand px-2 py-0.5 rounded-full pointer-events-none transition-opacity ${
          active ? "opacity-100" : "opacity-0 group-hover:opacity-100"
        }`}
        style={{ background: "rgba(58, 40, 32, 0.75)", color: "#FBF6EC", backdropFilter: "blur(4px)" }}
      >
        {label}
      </div>
    </button>
  );
}