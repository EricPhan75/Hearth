export default function Avatar({ member, size = 56, ring = false }) {
  if (!member) return null;
  return (
    <div
      className={`rounded-full flex items-center justify-center font-serif font-semibold text-white shrink-0 ${ring ? "ring-4 ring-white/80 cozy-shadow" : ""}`}
      style={{
        width: size,
        height: size,
        background: `linear-gradient(135deg, ${member.color} 0%, ${member.color}CC 100%)`,
        fontSize: size * 0.42,
      }}
    >
      <span>{member.emoji}</span>
    </div>
  );
}