import { useEffect, useState, useCallback } from "react";
import { appParams } from "@/lib/app-params";
import { CONNECTOR_IDS } from "@/lib/connectors";

const STORAGE_KEY = (key) => `hearth_connected_${key}`;
const PENDING_KEY = (key) => `hearth_oauth_pending_${key}`;

export function getIsConnected(key) {
  return localStorage.getItem(STORAGE_KEY(key)) === "1";
}

export function setConnected(key, value) {
  if (value) localStorage.setItem(STORAGE_KEY(key), "1");
  else localStorage.removeItem(STORAGE_KEY(key));
}

// Query live status from Base44 backend using the current user's token.
// Returns "connected" | "disconnected" | null (null = fallback to localStorage).
async function queryConnectorStatus(connectorId) {
  const token =
    localStorage.getItem("base44_access_token") ||
    localStorage.getItem("token");
  if (!token) return null;

  try {
    const res = await fetch(
      `/api/apps/${appParams.appId}/app-user-auth/connectors/${connectorId}/token`,
      { headers: { Authorization: `Bearer ${token}` } }
    );
    if (res.status === 200) {
      const data = await res.json();
      return data?.access_token ? "connected" : "disconnected";
    }
    if (res.status === 404) return "disconnected";
    return null; // 401/403/5xx — fall back to localStorage
  } catch {
    return null;
  }
}

// status per key: "checking" | "connected" | "disconnected" | "unconfigured"
export function useIntegrationStatus(keys) {
  const [statuses, setStatuses] = useState(() =>
    Object.fromEntries(keys.map((k) => [k, "checking"]))
  );

  const check = useCallback(async (key) => {
    setStatuses((prev) => ({ ...prev, [key]: "checking" }));

    if (!CONNECTOR_IDS[key]) {
      setStatuses((prev) => ({ ...prev, [key]: "unconfigured" }));
      return;
    }

    // If we just came back from an OAuth redirect, mark as connected immediately
    if (sessionStorage.getItem(PENDING_KEY(key))) {
      sessionStorage.removeItem(PENDING_KEY(key));
      setConnected(key, true);
      setStatuses((prev) => ({ ...prev, [key]: "connected" }));
      return;
    }

    // Query live status from the server; fall back to localStorage on failure
    const serverStatus = await queryConnectorStatus(CONNECTOR_IDS[key]);
    if (serverStatus !== null) {
      setConnected(key, serverStatus === "connected");
      setStatuses((prev) => ({ ...prev, [key]: serverStatus }));
      return;
    }

    // Fallback: read cached state from localStorage
    setStatuses((prev) => ({
      ...prev,
      [key]: getIsConnected(key) ? "connected" : "disconnected",
    }));
  }, []);

  useEffect(() => {
    keys.forEach(check);
  }, []);

  return { statuses, recheck: check };
}

// Call before redirecting to OAuth so we can detect the return
export function markOAuthPending(key) {
  sessionStorage.setItem(PENDING_KEY(key), "1");
}
