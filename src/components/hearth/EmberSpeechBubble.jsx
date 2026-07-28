import { useEffect, useState } from "react";
import { X } from "lucide-react";

// AC-style speech bubble. Renders as a normal block so the parent controls
// position. Greeting types out character-by-character, then quick-reply
// chips fade in.
//
// Props:
//   open          - whether the bubble is showing
//   greeting      - full text Hearth "says" first
//   quickReplies  - array of { id, label, onClick }
//   onAskMore     - opens the full chat modal
//   onClose       - close the bubble
//   showTail      - show the downward tail (default true)
export default function EmberSpeechBubble({
  open,
  greeting = "hi! what can I help with today?",
  quickReplies = [],
  onAskMore,
  onClose,
  showTail = true,
}) {
  const [typed, setTyped] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!open) return;
    setTyped("");
    setDone(false);
    let i = 0;
    const interval = setInterval(() => {
      i++;
      setTyped(greeting.slice(0, i));
      if (i >= greeting.length) {
        clearInterval(interval);
        setTimeout(() => setDone(true), 80);
      }
    }, 28);
    return () => clearInterval(interval);
  }, [open, greeting]);

  if (!open) return null;

  return (
    <div className={`relative ${showTail ? "speech-bubble" : "speech-bubble-tailless"} animate-float-up`}>
      {/* Close button */}
      <button
        onClick={onClose}
        aria-label="Close"
        className="absolute -top-2 -right-2 w-7 h-7 rounded-full flex items-center justify-center transition hover:scale-110"
        style={{
          background: "#FBF6EC",
          border: "2.5px solid #5A4530",
          boxShadow: "0 2px 0 #5A4530",
          color: "#5A4530",
        }}
      >
        <X className="w-3.5 h-3.5" strokeWidth={3} />
      </button>

      {/* Hearth tag */}
      <div className="flex items-center gap-2 mb-2">
        <div
          className="w-6 h-6 rounded-full flex items-center justify-center"
          style={{
            background: "radial-gradient(circle at 50% 60%, #F5D78A 0%, #D4A857 50%, #C5705D 100%)",
            border: "1.5px solid #7A3525",
          }}
        >
          <span className="text-[10px]">🔥</span>
        </div>
        <span className="font-serif font-semibold text-charcoal text-sm">Hearth</span>
      </div>

      {/* Typing-effect greeting */}
      <div
        className="text-base leading-snug text-charcoal mb-3 min-h-[2.4em]"
        style={{ fontFamily: "'Caveat', cursive", fontSize: "20px" }}
      >
        {typed}
        {!done && <span className="typing-cursor" />}
      </div>

      {/* Quick reply chips */}
      <div
        className="flex flex-wrap gap-2 transition-opacity duration-300"
        style={{ opacity: done ? 1 : 0 }}
      >
        {quickReplies.map((r) => (
          <button
            key={r.id}
            onClick={r.onClick}
            className="btn-chunky text-xs"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
          >
            {r.label}
          </button>
        ))}
        {onAskMore && (
          <button
            onClick={onAskMore}
            className="btn-chunky btn-chunky-primary text-xs"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
          >
            ask me something else →
          </button>
        )}
      </div>
    </div>
  );
}
