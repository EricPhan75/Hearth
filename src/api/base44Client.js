// Standalone client shim — replaces the Base44 SDK so this app runs and deploys
// WITHOUT Base44 hosting. It implements only the surface this app actually uses.
//
//  - auth:      stubbed (the deployed app is open; every visitor is a guest)
//  - entities:  Document.list() returns the built-in demo documents
//  - functions: "hearthChat"  -> POST to VITE_CHAT_ENDPOINT (your Worker)
//               "notifications"/"uploadDoc" -> stubbed so the UI degrades cleanly
//
// Callers read `res.data`, matching what the real SDK returned.

import { DOCUMENTS } from "@/lib/hearthData";

const CHAT_ENDPOINT = import.meta.env.VITE_CHAT_ENDPOINT || "https://hearth.phandangco1007.workers.dev";

const MOCK_USER = {
  id: "local-user",
  full_name: "Guest",
  email: "guest@localhost",
  role: "admin",
};

async function invoke(name, payload = {}) {
  if (name === "hearthChat") {
    if (!CHAT_ENDPOINT) {
      const reply =
        "Chat isn't wired up yet — set VITE_CHAT_ENDPOINT to your deployed hearthChat Worker and redeploy to bring me to life.";
      return {
        data: {
          reply,
          action: null,
          history: [
            ...(payload.history ?? []),
            { role: "user", content: payload.message },
            { role: "assistant", content: reply },
          ],
        },
      };
    }
    const res = await fetch(CHAT_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error(`hearthChat endpoint returned ${res.status}`);
    return { data: await res.json() };
  }

  if (name === "notifications") {
    // Empty -> Timeline falls back to its built-in static nudge.
    return { data: { notifications: [] } };
  }

  if (name === "uploadDoc") {
    // Upload persistence isn't wired off-Base44; acknowledge so the
    // fire-and-forget upload animation completes cleanly.
    return { data: { category: payload?.category || "ids", ok: true } };
  }

  return { data: {} };
}

export const base44 = {
  auth: {
    me: async () => MOCK_USER,
    logout: () => {},
    redirectToLogin: () => {},
    updateMe: async (patch = {}) => ({ ...MOCK_USER, ...patch }),
  },
  entities: {
    Document: {
      list: async () => DOCUMENTS,
      delete: async () => ({ ok: true }),
    },
  },
  functions: { invoke },
};
