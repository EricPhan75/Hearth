import { useNavigate } from "react-router-dom";
import { useAuth } from "@/lib/AuthContext";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { User, Settings, LogOut } from "lucide-react";

const AVATAR_COLORS = [
  "bg-rose-500",
  "bg-orange-500",
  "bg-amber-500",
  "bg-emerald-500",
  "bg-teal-500",
  "bg-cyan-500",
  "bg-blue-500",
  "bg-violet-500",
  "bg-purple-500",
  "bg-pink-500",
];

function getAvatarColor(seed) {
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    hash = seed.charCodeAt(i) + ((hash << 5) - hash);
  }
  return AVATAR_COLORS[Math.abs(hash) % AVATAR_COLORS.length];
}

function getInitials(user) {
  if (user?.full_name) {
    return user.full_name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((w) => w[0].toUpperCase())
      .join("");
  }
  if (user?.email) {
    return user.email[0].toUpperCase();
  }
  return "?";
}

export default function AccountMenu() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const seed = user?.email ?? user?.full_name ?? "user";
  const initials = getInitials(user);
  const colorClass = getAvatarColor(seed);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button className="rounded-full focus:outline-none transition-transform active:scale-95">
          {user?.profile_picture ? (
            <img
              src={user.profile_picture}
              alt={initials}
              className="h-9 w-9 rounded-full object-cover hover:opacity-80 transition-opacity"
            />
          ) : (
            <div
              className={`h-9 w-9 rounded-full ${colorClass} flex items-center justify-center text-white text-sm font-semibold select-none hover:brightness-110 transition-all`}
            >
              {initials}
            </div>
          )}
        </button>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" className="w-48">
        {user?.full_name || user?.email ? (
          <>
            <div className="px-3 py-2">
              {user.full_name && (
                <p className="text-sm font-medium truncate">{user.full_name}</p>
              )}
              {user.email && (
                <p className="text-xs text-muted-foreground truncate">{user.email}</p>
              )}
            </div>
            <DropdownMenuSeparator />
          </>
        ) : null}

        <DropdownMenuItem onClick={() => navigate("/account")}>
          <User className="mr-2 h-4 w-4" />
          User Profile
        </DropdownMenuItem>

        <DropdownMenuItem onClick={() => navigate("/settings")}>
          <Settings className="mr-2 h-4 w-4" />
          Account Settings
        </DropdownMenuItem>

        <DropdownMenuSeparator />

        <DropdownMenuItem
          onClick={() => logout(true)}
          className="text-destructive focus:text-destructive"
        >
          <LogOut className="mr-2 h-4 w-4" />
          Log out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
