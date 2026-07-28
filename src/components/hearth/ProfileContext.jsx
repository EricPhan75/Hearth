// Tiny localStorage-backed "who's logged in" — no real auth
import { useEffect, useState } from "react";
import { MEMBERS } from "@/lib/hearthData";

export function useActiveProfile() {
  const [profileId, setProfileId] = useState(() => {
    if (typeof window === "undefined") return null;
    return window.localStorage.getItem("hearth_profile") || null;
  });

  useEffect(() => {
    if (profileId) window.localStorage.setItem("hearth_profile", profileId);
  }, [profileId]);

  const profile = MEMBERS.find((m) => m.id === profileId) || null;

  const switchProfile = (id) => setProfileId(id);
  const logout = () => {
    window.localStorage.removeItem("hearth_profile");
    setProfileId(null);
  };

  return { profile, profileId, switchProfile, logout };
}