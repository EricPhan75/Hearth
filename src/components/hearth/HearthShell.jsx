import { Link, useLocation, useNavigate } from "react-router-dom";
import { Home, Calendar, Receipt, Flame, Trees } from "lucide-react";
import { useActiveProfile } from "@/components/hearth/ProfileContext";
import { HOUSEHOLD } from "@/lib/hearthData";
import IntegrationStatusBar from "@/components/IntegrationStatusBar";
import AccountMenu from "@/components/AccountMenu";

const NAV = [
  { to: "/vault", label: "Vault", icon: Home },
  { to: "/timeline", label: "Timeline", icon: Calendar },
  { to: "/bills", label: "Bills", icon: Receipt },
  { to: "/neighborhood", label: "Neighborhood", icon: Trees },
];

export default function HearthShell({ children }) {
  const { profile } = useActiveProfile();
  const location = useLocation();
  const navigate = useNavigate();

  if (!profile) {
    if (typeof window !== "undefined" && location.pathname !== "/profile") {
      navigate("/profile");
    }
    return null;
  }

  return (
    <div className="min-h-screen bg-cream paper-texture pb-24">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-cream/85 backdrop-blur-md border-b border-[#E8DDC8]">
        <div className="max-w-5xl mx-auto px-5 py-3 flex items-center gap-3">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: "linear-gradient(135deg, #C5705D, #D4A857)" }}>
              <Flame className="w-5 h-5 text-white" />
            </div>
            <div className="leading-tight">
              <div className="font-serif font-semibold text-charcoal text-lg">Hearth</div>
              <div className="text-[11px] text-soft-brown -mt-0.5">{HOUSEHOLD.name}</div>
            </div>
          </Link>
          <div className="ml-auto flex items-center gap-2">
            <button
              onClick={() => navigate("/profile")}
              className="text-xs text-soft-brown hover:text-charcoal font-medium px-3 py-1.5 rounded-full hover:bg-beige transition"
            >
              switch profile
            </button>
            <IntegrationStatusBar />
            <AccountMenu />
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-5 pt-6">{children}</main>

      {/* Bottom nav */}
      <nav className="fixed bottom-0 left-0 right-0 z-30 bg-cream/95 backdrop-blur-md border-t border-[#E8DDC8]">
        <div className="max-w-5xl mx-auto px-3 py-2 flex items-center justify-around">
          {NAV.map((item) => {
            const Icon = item.icon;
            const active = location.pathname.startsWith(item.to);
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-2xl transition ${
                  active ? "text-terracotta bg-beige" : "text-soft-brown hover:text-charcoal"
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="text-[10px] font-medium">{item.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>

    </div>
  );
}