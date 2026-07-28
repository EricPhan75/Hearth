// Decorative cozy sunset street scene used on profile picker
export default function StreetBackground({ children }) {
  return (
    <div className="relative min-h-screen overflow-hidden" style={{ background: "linear-gradient(180deg, #F5C28C 0%, #F5D78A 35%, #F5EBD8 70%, #A8C088 100%)" }}>
      {/* Sun */}
      <div className="absolute top-16 right-24 w-32 h-32 rounded-full opacity-80" style={{ background: "radial-gradient(circle, #F5D78A 0%, #D4A857 60%, transparent 80%)" }} />

      {/* Rolling hills */}
      <svg className="absolute bottom-0 w-full" viewBox="0 0 1200 300" preserveAspectRatio="none" style={{ height: "40vh" }}>
        <path d="M0,300 L0,180 Q300,100 600,160 T1200,140 L1200,300 Z" fill="#B5C6A0" opacity="0.8" />
        <path d="M0,300 L0,220 Q400,160 800,200 T1200,210 L1200,300 Z" fill="#8FB87A" opacity="0.9" />
        <path d="M0,300 L0,260 Q300,230 700,250 T1200,250 L1200,300 Z" fill="#6B8E5A" />
      </svg>

      {/* Tiny houses on the horizon */}
      <svg className="absolute" style={{ bottom: "32vh", left: "8%", width: 60, height: 60 }} viewBox="0 0 60 60">
        <path d="M10 35 L30 18 L50 35 Z" fill="#C5705D" />
        <rect x="14" y="35" width="32" height="20" fill="#FBF6EC" />
        <rect x="26" y="42" width="8" height="13" fill="#7A6450" />
      </svg>
      <svg className="absolute" style={{ bottom: "30vh", right: "12%", width: 70, height: 70 }} viewBox="0 0 60 60">
        <path d="M10 35 L30 18 L50 35 Z" fill="#8FB87A" />
        <rect x="14" y="35" width="32" height="20" fill="#FBF6EC" />
        <rect x="26" y="42" width="8" height="13" fill="#7A6450" />
      </svg>

      {/* Butterflies */}
      <div className="absolute top-1/3 left-10 text-2xl animate-flutter" style={{ animationDuration: "12s" }}>🦋</div>
      <div className="absolute top-1/2 right-20 text-xl animate-flutter" style={{ animationDuration: "15s", animationDelay: "3s" }}>🦋</div>

      <div className="relative z-10">{children}</div>
    </div>
  );
}