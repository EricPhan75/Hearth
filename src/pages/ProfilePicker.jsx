import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useActiveProfile } from "@/components/hearth/ProfileContext";
import { MEMBERS, HOUSEHOLD } from "@/lib/hearthData";
import LivingRoomScene from "@/components/hearth/LivingRoomScene";
import BigEmber from "@/components/hearth/BigEmber";
import EmberSpeechBubble from "@/components/hearth/EmberSpeechBubble";
import Figurine from "@/components/hearth/Figurine";
import { Lock, Flame } from "lucide-react";

export default function ProfilePicker() {
  const navigate = useNavigate();
  const { switchProfile } = useActiveProfile();
  const [bubbleOpen, setBubbleOpen] = useState(false);
  const [hovered, setHovered] = useState(null);

  useEffect(() => {
    const t = setTimeout(() => setBubbleOpen(true), 600);
    return () => clearTimeout(t);
  }, []);

  const pick = (id) => {
    switchProfile(id);
    setTimeout(() => navigate("/"), 250);
  };

  const hoveredMember = MEMBERS.find((m) => m.id === hovered);

  const greeting = hoveredMember
    ? `oh, ${hoveredMember.name.split(" ")[0].toLowerCase()}! welcome back ✨`
    : "welcome home! who's coming in today?";

  return (
    <div className="fixed inset-0 overflow-hidden bg-[#3A2820]">
      {/* Living room background (hotspots present but inert here) */}
      <LivingRoomScene />

      {/* Top-left brand */}
      <div className="absolute top-5 left-5 z-20 flex items-center gap-2">
        <div className="w-9 h-9 rounded-xl flex items-center justify-center cozy-shadow" style={{ background: "linear-gradient(135deg, #C5705D, #D4A857)" }}>
          <Flame className="w-5 h-5 text-white" />
        </div>
        <div className="leading-tight">
          <div className="font-serif font-semibold text-lg drop-shadow" style={{ color: "#FBF6EC" }}>Hearth</div>
          <div className="text-[11px] -mt-0.5 drop-shadow" style={{ color: "rgba(251, 246, 236, 0.75)" }}>{HOUSEHOLD.name}</div>
        </div>
      </div>

      {/* Title above Hearth */}
      <div
        className="absolute left-1/2 -translate-x-1/2 z-10 text-center pointer-events-none animate-float-up"
        style={{ top: "8%" }}
      >
        <div className="font-hand text-2xl drop-shadow-md" style={{ color: "rgba(251, 246, 236, 0.95)" }}>
          who's home?
        </div>
      </div>

      {/* Big Hearth on the floor with speech bubble greeting */}
      <div
        className="absolute left-1/2 -translate-x-1/2 z-10 pointer-events-auto"
        style={{ bottom: "32vh" }}
      >
        <div className="relative">
          <div
            style={{
              position: "absolute",
              left: "50%",
              bottom: "calc(100% + 26px)",
              transform: "translateX(-50%)",
              width: "min(460px, 92vw)",
              zIndex: 30,
              pointerEvents: bubbleOpen ? "auto" : "none",
            }}
          >
            <EmberSpeechBubble
              open={bubbleOpen}
              greeting={greeting}
              quickReplies={[]}
              onClose={() => setBubbleOpen(false)}
              showTail={true}
            />
          </div>
          <BigEmber
            size={240}
            talking={bubbleOpen}
            butler={true}
            onClick={() => setBubbleOpen((v) => !v)}
          />
        </div>
      </div>

      {/* Bottom strip: figurines as profile pickers */}
      <div className="absolute bottom-0 left-0 right-0 z-20 pb-5 px-4 pointer-events-auto">
        <div className="flex items-end justify-center gap-3 md:gap-6">
          {MEMBERS.map((m, i) => {
            const isHovered = hovered === m.id;
            return (
              <button
                key={m.id}
                onClick={() => pick(m.id)}
                onMouseEnter={() => setHovered(m.id)}
                onMouseLeave={() => setHovered(null)}
                className="flex flex-col items-center animate-float-up transition-transform"
                style={{ animationDelay: `${i * 80}ms` }}
              >
                <div className={`transition-all duration-300 ${isHovered ? "-translate-y-2 scale-110" : ""}`}>
                  <Figurine
                    member={m}
                    size={108}
                    active={isHovered}
                    label={m.name.split(" ")[0]}
                  />
                </div>
                <div
                  className="mt-1 px-3 py-1 rounded-full flex items-center gap-1.5"
                  style={{
                    background: "#FBF6EC",
                    border: "2.5px solid #5A4530",
                    boxShadow: isHovered ? "0 4px 0 #5A4530, 0 0 16px rgba(245, 215, 138, 0.6)" : "0 3px 0 #5A4530",
                  }}
                >
                  <span className="font-serif font-semibold text-charcoal text-sm">{m.name.split(" ")[0]}</span>
                  <span
                    className="text-[10px] font-bold px-1.5 py-0.5 rounded-full"
                    style={{
                      background: m.role === "Admin" ? "rgba(197, 112, 93, 0.18)" : "rgba(107, 142, 90, 0.2)",
                      color: m.role === "Admin" ? "#C5705D" : "#4A7C59",
                    }}
                  >
                    {m.role === "Admin" ? "👑" : "✦"} {m.role}
                  </span>
                  {m.role === "Admin" && <Lock className="w-3 h-3 text-soft-brown/60" />}
                </div>
                <div className="text-[10px] mt-0.5 font-hand" style={{ color: "rgba(251, 246, 236, 0.8)" }}>
                  {m.relation}
                </div>
              </button>
            );
          })}
        </div>
        <div className="text-center font-hand text-base mt-4" style={{ color: "rgba(251, 246, 236, 0.7)" }}>
          tap a figurine to step inside ✨
        </div>
      </div>
    </div>
  );
}
