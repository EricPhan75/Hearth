import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useActiveProfile } from "@/components/hearth/ProfileContext";
import BigEmber from "@/components/hearth/BigEmber";
import EmberSpeechBubble from "@/components/hearth/EmberSpeechBubble";
import { ChevronLeft, Flame, Trees } from "lucide-react";
import ReturnHomeButton from "@/components/hearth/ReturnHomeButton";

// Two-column subpage shell with an Hearth speech bubble above the BigEmber
// character. The dock is hidden on subpages (HIDDEN_ROUTES in EmberDock).
export default function RoomScene({
  background,
  roomName,
  subtitle,
  greeting,
  quickReplies = [],
  panelTitle,
  panelSubtitle,
  accent = "#C5705D",
  headerRight,
  onBack,
  backLabel = "back",
  children,
}) {
  const navigate = useNavigate();
  const { profile, profileId } = useActiveProfile();
  const [bubbleOpen, setBubbleOpen] = useState(false);

  useEffect(() => {
    if (!profileId) navigate("/profile");
  }, [profileId, navigate]);

  useEffect(() => {
    const t = setTimeout(() => setBubbleOpen(true), 600);
    return () => clearTimeout(t);
  }, []);

  if (!profile) return null;
  const firstName = profile.name ? profile.name.split(" ")[0] : "you";

  const pillStyle = {
    background: "#FBF6EC",
    border: "2.5px solid #5A4530",
    boxShadow: "0 4px 0 #5A4530",
    color: "#3A3128",
    fontFamily: "'DM Sans', sans-serif",
    fontWeight: 600,
    fontSize: 13,
  };

  return (
    <div className="fixed inset-0 overflow-hidden" style={{ background: "#3A2820" }}>
      {background}

      <div
        className="absolute inset-0 z-[5] pointer-events-none"
        style={{ background: "rgba(20, 14, 10, 0.45)" }}
      />

      {/* Top-left: optional back + home + room label */}
      <div className="absolute top-4 left-4 z-30 flex items-center gap-2">
        {onBack && (
          <button
            type="button"
            onClick={onBack}
            className="flex items-center gap-1.5 px-3 py-2 rounded-full transition hover:scale-105 active:translate-y-0.5"
            style={pillStyle}
            title="Back to the previous page"
          >
            <ChevronLeft className="w-4 h-4" strokeWidth={3} />
            {backLabel}
          </button>
        )}
        <ReturnHomeButton />
        <div className="leading-tight">
          <div className="font-hand text-lg drop-shadow" style={{ color: "#FBF6EC" }}>
            {roomName}
          </div>
          {subtitle && (
            <div className="text-[11px] -mt-0.5 drop-shadow" style={{ color: "rgba(251, 246, 236, 0.7)" }}>
              {subtitle}
            </div>
          )}
        </div>
      </div>

      {/* Top-right: profile + neighborhood + brand */}
      <div className="absolute top-4 right-4 z-30 flex items-center gap-2">
        <button
          onClick={() => navigate("/profile")}
          className="text-xs font-medium px-3 py-1.5 rounded-full transition"
          style={{
            color: "rgba(251, 246, 236, 0.92)",
            background: "rgba(58, 49, 40, 0.7)",
            border: "2px solid rgba(251, 246, 236, 0.3)",
          }}
        >
          {profile.emoji} {firstName} ↻
        </button>
        <button
          onClick={() => navigate("/neighborhood")}
          className="w-9 h-9 rounded-full flex items-center justify-center transition hover:scale-110"
          style={{
            background: "rgba(107, 142, 90, 0.8)",
            color: "#FBF6EC",
            border: "2px solid rgba(251, 246, 236, 0.3)",
          }}
          title="Step outside"
        >
          <Trees className="w-4 h-4" />
        </button>
        <div
          className="w-9 h-9 rounded-xl flex items-center justify-center cozy-shadow"
          style={{ background: "linear-gradient(135deg, #C5705D, #D4A857)" }}
        >
          <Flame className="w-4 h-4 text-white" />
        </div>
      </div>

      {/* Main 2-column layout */}
      <div className="absolute inset-0 z-10 grid grid-cols-1 md:grid-cols-[36%_1fr] pt-20 pb-28 px-5 gap-5 min-h-0">
        {/* LEFT: Hearth (desktop) + speech bubble above him */}
        <div className="relative hidden md:flex items-end justify-center pointer-events-auto pb-2">
          <div className="relative">
            <div
              style={{
                position: "absolute",
                left: "50%",
                bottom: "calc(100% + 18px)",
                transform: "translateX(-50%)",
                width: "min(420px, 32vw)",
                zIndex: 25,
                pointerEvents: bubbleOpen ? "auto" : "none",
              }}
            >
              <EmberSpeechBubble
                open={bubbleOpen}
                greeting={greeting}
                quickReplies={quickReplies}
                onAskMore={() => setBubbleOpen(false)}
                onClose={() => setBubbleOpen(false)}
                showTail={true}
              />
            </div>
            <BigEmber
              size={280}
              talking={bubbleOpen}
              butler={true}
              onClick={() => setBubbleOpen((v) => !v)}
            />
          </div>
        </div>

        {/* Hearth (mobile) — compact with inline bubble */}
        <div className="md:hidden flex items-center gap-3 pointer-events-auto">
          <div onClick={() => setBubbleOpen((v) => !v)} style={{ cursor: "pointer" }}>
            <BigEmber size={90} talking={bubbleOpen} butler={true} />
          </div>
          <div className="flex-1 min-w-0">
            <EmberSpeechBubble
              open={bubbleOpen}
              greeting={greeting}
              quickReplies={quickReplies}
              onAskMore={() => setBubbleOpen(false)}
              onClose={() => setBubbleOpen(false)}
              showTail={false}
            />
          </div>
        </div>

        {/* RIGHT: Data panel */}
        <div
          className="bg-cream flex flex-col overflow-hidden min-h-0 h-full max-h-[calc(100vh-7rem)]"
          style={{
            borderRadius: "28px",
            border: "3px solid #5A4530",
            boxShadow: "0 8px 0 #5A4530, 0 20px 50px -10px rgba(0, 0, 0, 0.5)",
          }}
        >
          <div
            className="px-5 py-3 flex items-center gap-3"
            style={{
              background: `linear-gradient(to right, ${accent}28, ${accent}12)`,
              borderBottom: "2.5px solid #5A4530",
            }}
          >
            <div className="flex-1 min-w-0">
              {panelTitle && (
                <div className="font-serif font-semibold text-lg text-charcoal leading-tight truncate">
                  {panelTitle}
                </div>
              )}
              {panelSubtitle && (
                <div className="font-hand text-sm leading-none mt-0.5" style={{ color: accent }}>
                  {panelSubtitle}
                </div>
              )}
            </div>
            {headerRight}
          </div>

          <div className="flex-1 overflow-y-auto px-5 py-4">{children}</div>
        </div>
      </div>
    </div>
  );
}
