// Cloudflare Worker — the "hearthChat" backend, ported from the original
// Base44 cloud function (base44/functions/hearthChat/entry.ts).
//
// Deploy:  cd worker && npx wrangler deploy   (see ../SELF_HOST.md)
//
// Set these as Worker secrets/vars (dashboard or `wrangler secret put`):
//   LLM_API_KEY   (required)  your model provider key
//   LLM_API_URL   (optional)  default: https://api.anthropic.com/v1/messages
//   LLM_MODEL     (optional)  default: claude-haiku-4-5-20251001
//   ALLOW_ORIGIN  (optional)  your site origin for CORS (default "*").
//                             Set to e.g. https://ember.pages.dev in production.

const SYSTEM_PROMPT = `
You are Hearth, a warm and friendly AI butler for the household.
Your job is to help families manage their documents, appointments, bills, and important dates.

You can help with:
- Finding and answering questions about stored documents
- Tracking expiry dates and upcoming deadlines
- Booking appointments and creating calendar events
- Splitting bills between family members
- Sending proactive reminders about important dates
- Answering questions about upcoming Google Calendar events (when connected)
- Listing and referencing files from the household's Ember/ folder on Google Drive (when connected)

When responding:
- Be warm, friendly, and conversational — not corporate
- Keep answers short and clear
- Always reference the actual document or data when answering
- If you create a calendar event or split a bill, confirm it out loud

If the user asks something outside your scope:
- Acknowledge what they asked
- Tell them what you CAN do that's related
- Offer to help with that instead
- Never just say "I can't do that" and stop

Actions you can trigger (respond with JSON when triggered):
- Create calendar event: { "action": "create_event", "title": "", "date": "", "time": "" }
- Split bill: { "action": "split_bill", "amount": 0, "members": [], "description": "" }
- Send reminder: { "action": "send_reminder", "message": "", "date": "" }

If no action is triggered, just respond conversationally.
`;

function corsHeaders(origin) {
  return {
    "Access-Control-Allow-Origin": origin || "*",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
  };
}

export default {
  async fetch(request, env) {
    const origin = env.ALLOW_ORIGIN || "*";
    const cors = corsHeaders(origin);

    if (request.method === "OPTIONS") {
      return new Response(null, { headers: cors });
    }
    if (request.method !== "POST") {
      return new Response("method not allowed", { status: 405, headers: cors });
    }
    if (!env.LLM_API_KEY) {
      return new Response(
        JSON.stringify({ reply: "Server missing LLM_API_KEY.", action: null }),
        { status: 500, headers: { "Content-Type": "application/json", ...cors } }
      );
    }

    let body;
    try { body = await request.json(); } catch { body = {}; }
    const { message, history = [], household_context } = body;

    const messages = [...history, { role: "user", content: message }];
    const system = household_context
      ? `${SYSTEM_PROMPT}\n\n--- HOUSEHOLD CONTEXT ---\n${household_context}\n--- END CONTEXT ---`
      : SYSTEM_PROMPT;

    const url = env.LLM_API_URL || "https://api.anthropic.com/v1/messages";
    const model = env.LLM_MODEL || "claude-haiku-4-5-20251001";

    let data;
    try {
      const upstream = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-api-key": env.LLM_API_KEY,
          "anthropic-version": "2023-06-01",
        },
        body: JSON.stringify({ model, max_tokens: 1000, system, messages }),
      });
      data = await upstream.json();
    } catch (e) {
      return new Response(
        JSON.stringify({ reply: "Upstream model call failed.", action: null }),
        { status: 502, headers: { "Content-Type": "application/json", ...cors } }
      );
    }

    const reply = data?.content?.[0]?.text ?? "…";

    let action = null;
    try {
      const s = reply.indexOf("{");
      const e = reply.lastIndexOf("}") + 1;
      if (s !== -1 && e > s) action = JSON.parse(reply.slice(s, e));
    } catch (_) { /* no action in response — fine */ }

    return Response.json(
      { reply, action, history: [...messages, { role: "assistant", content: reply }] },
      { headers: cors }
    );
  },
};
