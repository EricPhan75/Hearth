import { useNavigate } from "react-router-dom";
import { ChevronLeft } from "lucide-react";

/** Matches the "home" control in RoomScene (vault, bills, timeline, etc.). */
export default function ReturnHomeButton({ className = "", title = "Back to the living room" }) {
  const navigate = useNavigate();

  return (
    <button
      type="button"
      onClick={() => navigate("/")}
      title={title}
      className={`flex items-center gap-1.5 px-4 py-2 rounded-full transition hover:scale-105 active:translate-y-0.5 ${className}`.trim()}
      style={{
        background: "#FBF6EC",
        border: "2.5px solid #5A4530",
        boxShadow: "0 4px 0 #5A4530",
        color: "#3A3128",
        fontFamily: "'DM Sans', sans-serif",
        fontWeight: 600,
        fontSize: 13,
      }}
    >
      <ChevronLeft className="w-4 h-4" strokeWidth={3} />
      home
    </button>
  );
}
