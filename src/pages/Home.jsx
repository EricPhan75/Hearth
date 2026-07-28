import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useActiveProfile } from "@/components/hearth/ProfileContext";
import { TIMELINE_ITEMS, BILLS } from "@/lib/hearthData";
import { useDocuments } from "@/hooks/useDocuments";
import LivingRoomScene from "@/components/hearth/LivingRoomScene";
import BigEmber from "@/components/hearth/BigEmber";
import UploadAnimation from "@/components/hearth/UploadAnimation";
import BulletinBoard from "@/components/hearth/BulletinBoard";
import { Trees, Upload, Flame, Lock, X } from "lucide-react";

const HOTSPOT_META = {
  utilities: { label: "Utilities", route: "/vault/utilities", category: "utilities" },
  family:    { label: "Family",    route: "/vault/family",    category: "family" },
  medical:   { label: "Medical",   route: "/vault/medical",   category: "medical" },
  vehicle:   { label: "Vehicle",   route: "/vault/vehicle",   category: "vehicle" },
  timeline:  { label: "Timeline",  route: "/timeline" },
  financial: { label: "Financial", route: "/vault/financial", category: "financial" },
  bills:     { label: "Bills",     route: "/bills" },
  cabinet:   { label: "Records",   popover: true },
  bulletin:  { label: "Bulletin Board", modal: true },
};

const CABINET_OPTIONS = [
  { id: "ids",       name: "IDs",       desc: "passports · licenses · health cards", icon: "📇", adminOnly: true },
  { id: "insurance", name: "Insurance", desc: "home · auto · health · life",          icon: "🛡️", adminOnly: false },
  { id: "housing",   name: "Housing",   desc: "lease · mortgage · property tax",      icon: "🏡", adminOnly: false },
];

export default function Home() {
  const navigate = useNavigate();
  const { profile, profileId } = useActiveProfile();
  const [uploadOpen, setUploadOpen] = useState(false);
  const [cabinetOpen, setCabinetOpen] = useState(false);
  const [bulletinOpen, setBulletinOpen] = useState(false);
  const [tip, setTip] = useState(null);
  const { documents } = useDocuments();

  useEffect(() => {
    if (!profileId) navigate("/profile");
  }, [profileId, navigate]);

  const countFor = (key) => {
    if (key === "timeline") return TIMELINE_ITEMS.length;
    if (key === "bills") return BILLS.length;
    if (key === "cabinet") {
      return documents.filter((d) => ["ids", "insurance", "housing"].includes(d.category)).length;
    }
    const cat = HOTSPOT_META[key]?.category;
    if (!cat) return 0;
    return documents.filter((d) => d.category === cat).length;
  };

  const isMember = profile?.role === "Member";
  const cabinetLockedForMe = isMember;

  if (!profile) return null;

  const firstName = profile.name.split(" ")[0];

  const handleHotspot = (key) => {
    if (key === "cabinet") setCabinetOpen(true);
    else if (key === "bulletin") setBulletinOpen(true);
    else navigate(HOTSPOT_META[key].route);
  };

  const handleHotspotEnter = (key, e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setTip({ key, x: rect.left + rect.width / 2, y: rect.top });
  };

  const handleHotspotLeave = () => setTip(null);

  return (
    <div className="fixed inset-0 overflow-hidden bg-[#3A2820]">
      <LivingRoomScene
        onHotspot={handleHotspot}
        onHotspotEnter={handleHotspotEnter}
        onHotspotLeave={handleHotspotLeave}
      />

      {/* Floating tooltip over hovered hotspot */}
      {tip && (
        <div className="hotspot-tip" style={{ left: tip.x, top: tip.y, zIndex: 30 }}>
          {HOTSPOT_META[tip.key].label}
          {tip.key === "cabinet" && cabinetLockedForMe && (
            <span className="lock">🔒 partly locked</span>
          )}
          <span className="count">· {countFor(tip.key)}</span>
        </div>
      )}

      {/* Top-left brand */}
      <div className="absolute top-5 left-5 z-20 flex items-center gap-2">
        <div className="w-9 h-9 rounded-xl flex items-center justify-center cozy-shadow" style={{ background: "linear-gradient(135deg, #C5705D, #D4A857)" }}>
          <Flame className="w-5 h-5 text-white" />
        </div>
        <div className="leading-tight">
          <div className="font-serif font-semibold text-lg drop-shadow" style={{ color: "#FBF6EC" }}>Hearth</div>
          <div className="text-[11px] -mt-0.5 drop-shadow" style={{ color: "rgba(251, 246, 236, 0.75)" }}>42 Maple Lane</div>
        </div>
      </div>

      {/* Top-right: profile + upload + neighborhood */}
      <div className="absolute top-5 right-5 z-20 flex items-center gap-2">
        <button
          onClick={() => navigate("/profile")}
          className="text-xs font-medium px-3 py-1.5 rounded-full backdrop-blur-sm transition"
          style={{
            color: "rgba(251, 246, 236, 0.92)",
            background: "rgba(58, 49, 40, 0.55)",
            border: "2px solid rgba(251, 246, 236, 0.3)",
          }}
          title="Switch profile"
        >
          {profile.emoji} {firstName} ↻
        </button>
        <button
          onClick={() => setUploadOpen(true)}
          className="w-9 h-9 rounded-full backdrop-blur-sm flex items-center justify-center transition hover:scale-110"
          style={{ background: "rgba(58, 49, 40, 0.55)", color: "#FBF6EC", border: "2px solid rgba(251, 246, 236, 0.3)" }}
          title="Drop a document"
        >
          <Upload className="w-4 h-4" />
        </button>
        <button
          onClick={() => navigate("/neighborhood")}
          className="w-9 h-9 rounded-full backdrop-blur-sm flex items-center justify-center transition hover:scale-110"
          style={{ background: "rgba(107, 142, 90, 0.65)", color: "#FBF6EC", border: "2px solid rgba(251, 246, 236, 0.3)" }}
          title="Step outside to the neighborhood"
        >
          <Trees className="w-4 h-4" />
        </button>
      </div>

      {/* Greeting line above Hearth */}
      <div
        className="absolute left-1/2 -translate-x-1/2 z-10 text-center pointer-events-none animate-float-up"
        style={{ top: "12%" }}
      >
        <div className="font-hand text-2xl drop-shadow-md" style={{ color: "rgba(251, 246, 236, 0.95)" }}>
          welcome home, {firstName} ✨
        </div>
        <div className="font-hand text-base mt-1 drop-shadow" style={{ color: "rgba(251, 246, 236, 0.7)" }}>
          ✶ tap any object in the room to peek inside
        </div>
      </div>

      {/* Big Hearth on the floor — tap him to open the chat dock. */}
      <div
        className="absolute left-1/2 -translate-x-1/2 z-10 pointer-events-auto"
        style={{ bottom: "180px" }}
      >
        <BigEmber
          size={240}
          talking={false}
          butler={true}
          onClick={() => window.dispatchEvent(new CustomEvent("ember-open"))}
        />
      </div>

      {/* Cabinet popover */}
      {cabinetOpen && (
        <div
          className="fixed inset-0 z-40 flex items-center justify-center backdrop-blur-sm"
          style={{ background: "rgba(26, 20, 16, 0.55)" }}
          onClick={() => setCabinetOpen(false)}
        >
          <div
            className="relative bg-cream p-6 md:p-8 w-[min(560px,92vw)]"
            style={{
              borderRadius: "32px",
              border: "3px solid #5A4530",
              boxShadow: "0 8px 0 #5A4530, 0 20px 40px -10px rgba(58, 40, 32, 0.5)",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setCabinetOpen(false)}
              className="absolute -top-3 -right-3 w-9 h-9 rounded-full flex items-center justify-center transition hover:scale-110"
              style={{ background: "#FBF6EC", border: "2.5px solid #5A4530", boxShadow: "0 3px 0 #5A4530", color: "#5A4530" }}
            >
              <X className="w-4 h-4" strokeWidth={3} />
            </button>
            <div className="font-hand text-terracotta text-xl mb-1">the records cabinet</div>
            <h2 className="font-serif text-2xl font-semibold text-charcoal mb-4">which drawer?</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {CABINET_OPTIONS.map((opt) => {
                const locked = opt.adminOnly && isMember;
                return (
                  <button
                    key={opt.id}
                    disabled={locked}
                    onClick={() => {
                      setCabinetOpen(false);
                      navigate(`/vault/${opt.id}`);
                    }}
                    className={`relative text-left p-4 transition ${
                      locked
                        ? "cursor-not-allowed opacity-60"
                        : "hover:-translate-y-1 active:translate-y-0.5"
                    }`}
                    style={{
                      background: locked ? "rgba(245, 235, 216, 0.6)" : "#FFFFFF",
                      borderRadius: "20px",
                      border: locked ? "2.5px solid rgba(122, 100, 80, 0.3)" : "2.5px solid #5A4530",
                      boxShadow: locked ? "none" : "0 4px 0 #5A4530, 0 8px 14px -4px rgba(58, 40, 32, 0.3)",
                    }}
                  >
                    <div className="text-3xl mb-1">{opt.icon}</div>
                    <div className={`font-serif font-semibold ${locked ? "text-soft-brown/60" : "text-charcoal"}`}>
                      {opt.name}
                    </div>
                    <div className={`text-xs mt-0.5 ${locked ? "text-soft-brown/50" : "text-soft-brown"}`}>
                      {opt.desc}
                    </div>
                    {locked && (
                      <div className="mt-2 flex items-center gap-1 text-[11px] text-terracotta font-medium">
                        <Lock className="w-3 h-3" /> ask mom or dad
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
            <div className="mt-4 text-xs text-soft-brown font-hand">
              {isMember
                ? "you can see what's shared with the household. some drawers are admin-locked."
                : "you're an admin — every drawer is yours."}
            </div>
          </div>
        </div>
      )}

      {uploadOpen && <UploadAnimation onClose={() => setUploadOpen(false)} />}
      <BulletinBoard open={bulletinOpen} onClose={() => setBulletinOpen(false)} />
    </div>
  );
}
