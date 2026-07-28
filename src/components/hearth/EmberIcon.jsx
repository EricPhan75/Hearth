export default function EmberIcon({ size = 40, animate = true }) {
  return (
    <div
      className={`relative rounded-full flex items-center justify-center ${animate ? "animate-glow" : ""}`}
      style={{
        width: size,
        height: size,
        background: "radial-gradient(circle at 50% 60%, #F5D78A 0%, #D4A857 40%, #C5705D 100%)",
        boxShadow: "0 0 20px rgba(212, 168, 87, 0.4)",
      }}
    >
      <svg viewBox="0 0 24 24" width={size * 0.65} height={size * 0.65}>
        <path
          d="M12 2 C 8 6 6 9 6 13 C 6 17 9 21 12 21 C 15 21 18 17 18 13 C 18 11 17 9 15 7 C 14 9 13 10 12 9 C 11 8 12 5 12 2 Z"
          fill="#FBF6EC"
          opacity="0.95"
        />
        <circle cx="10.5" cy="14" r="0.9" fill="#3A3128" />
        <circle cx="13.5" cy="14" r="0.9" fill="#3A3128" />
        <path d="M 10.8 16.5 Q 12 17.5 13.2 16.5" stroke="#3A3128" strokeWidth="0.6" fill="none" strokeLinecap="round" />
      </svg>
    </div>
  );
}