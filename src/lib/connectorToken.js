import { appParams } from "@/lib/app-params";

export async function getConnectorToken(connectorId) {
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
      return data?.access_token ?? null;
    }
    return null;
  } catch {
    return null;
  }
}
