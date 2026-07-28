import { useCallback, useEffect, useState } from "react";
import { NEIGHBORS } from "@/lib/hearthData";

const STORAGE_KEY = "hearth_neighborhood_friends";

const HOUSE_COLORS = ["#C5705D", "#8FB87A", "#A78BCC", "#7BA7C9", "#D4A857", "#8FB8C9", "#E8A5B8", "#7A6450"];

function neighborToFriend(neighbor) {
  return {
    id: neighbor.id,
    friendName: neighbor.name.replace(/^The /, "").replace(/'s$/, ""),
    householdName: neighbor.name,
    address: neighbor.subtitle,
    color: neighbor.color,
    garden: neighbor.garden,
    smoke: neighbor.smoke,
    decorations: neighbor.state === "lively" ? ["string-lights"] : neighbor.state === "thriving" ? ["bird-feeder"] : [],
  };
}

function defaultFriends() {
  return NEIGHBORS.slice(0, 3).map(neighborToFriend);
}

function loadFriends() {
  if (typeof window === "undefined") return defaultFriends();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultFriends();
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : defaultFriends();
  } catch {
    return defaultFriends();
  }
}

function pickColor(existing) {
  const used = new Set(existing.map((f) => f.color));
  const available = HOUSE_COLORS.filter((c) => !used.has(c));
  const pool = available.length ? available : HOUSE_COLORS;
  return pool[Math.floor(Math.random() * pool.length)];
}

export function useNeighborhoodFriends() {
  const [friends, setFriends] = useState(loadFriends);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(friends));
  }, [friends]);

  const addFriend = useCallback(({ friendName, householdName, address }) => {
    const trimmedName = friendName.trim();
    const trimmedHousehold = householdName.trim();
    if (!trimmedName || !trimmedHousehold) return false;

    setFriends((prev) => [
      ...prev,
      {
        id: `friend-${Date.now()}`,
        friendName: trimmedName,
        householdName: trimmedHousehold,
        address: address.trim() || "on your street",
        color: pickColor(prev),
        garden: "bloom",
        smoke: true,
        decorations: [],
      },
    ]);
    return true;
  }, []);

  const removeFriend = useCallback((id) => {
    setFriends((prev) => prev.filter((f) => f.id !== id));
  }, []);

  return { friends, addFriend, removeFriend };
}
