import HouseIllustration from "@/components/hearth/HouseIllustration";
import { HOUSEHOLD } from "@/lib/hearthData";
import { Sparkles } from "lucide-react";

function StreetHouse({ label, badge, address, houseProps, isYours = false }) {
  return (
    <div className="flex-shrink-0 snap-center flex flex-col items-center w-[200px] md:w-[220px]">
      <div className="relative">
        <HouseIllustration size={180} {...houseProps} />
        {badge && (
          <div
            className={`absolute -top-3 left-1/2 -translate-x-1/2 text-white text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1 cozy-shadow whitespace-nowrap ${
              isYours ? "bg-gold" : "bg-sage"
            }`}
          >
            {isYours && <Sparkles className="w-3 h-3" />}
            {badge}
          </div>
        )}
      </div>
      <div className="mt-2 text-center px-1">
        <div className="font-serif font-semibold text-charcoal text-sm leading-tight">{label}</div>
        {address && (
          <div className="text-[11px] text-soft-brown mt-0.5 line-clamp-2">{address}</div>
        )}
      </div>
    </div>
  );
}

export default function NeighborhoodStreet({ friends }) {
  const showScrollHint = friends.length > 0;

  return (
    <div
      className="relative rounded-3xl overflow-hidden cozy-shadow-lg border border-[#E8DDC8]"
      style={{ background: "linear-gradient(180deg, #B8D4E8 0%, #F5C28C 50%, #A8C088 80%, #8FB87A 100%)" }}
    >
      {/* Sky — fixed while houses scroll */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-6 right-10 w-20 h-20 rounded-full"
          style={{ background: "radial-gradient(circle, #F5D78A 0%, #D4A857 60%, transparent 80%)" }}
        />
        <div className="absolute top-4 left-10 text-3xl opacity-70 animate-flutter" style={{ animationDuration: "20s" }}>
          ☁️
        </div>
        <div
          className="absolute top-12 left-1/2 text-2xl opacity-60 animate-flutter"
          style={{ animationDuration: "25s", animationDelay: "3s" }}
        >
          ☁️
        </div>
        <div className="absolute top-16 left-1/4 text-sm animate-flutter" style={{ animationDuration: "14s" }}>
          🐦
        </div>
      </div>

      <div
        className="relative z-10 overflow-x-auto overflow-y-hidden scroll-smooth snap-x snap-mandatory"
        style={{ WebkitOverflowScrolling: "touch" }}
      >
        <div className="flex items-end gap-6 md:gap-10 px-6 md:px-10 pt-14 md:pt-20 pb-6 min-w-min">
          <StreetHouse
            isYours
            label={HOUSEHOLD.name}
            address={HOUSEHOLD.address}
            badge="YOUR HOME"
            houseProps={{
              color: "#C5705D",
              smoke: true,
              garden: "bloom",
              windowsLit: [true, true, true],
              decorations: ["string-lights", "bird-feeder"],
            }}
          />

          {friends.map((friend) => (
            <StreetHouse
              key={friend.id}
              label={friend.householdName}
              address={friend.address}
              badge={friend.friendName}
              houseProps={{
                color: friend.color,
                smoke: friend.smoke ?? true,
                garden: friend.garden ?? "bloom",
                windowsLit: [true, true, true],
                decorations: friend.decorations ?? [],
              }}
            />
          ))}
        </div>
      </div>

      {showScrollHint && (
        <p className="relative z-10 text-center text-[11px] text-charcoal/80 pb-3 font-medium">
          ← scroll along the street to visit neighbors →
        </p>
      )}
    </div>
  );
}
