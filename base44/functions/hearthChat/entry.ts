import { createClientFromRequest } from "npm:@base44/sdk@0.7.0";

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

Examples of out-of-scope handling:
User: "Can you order me a pizza?"
Hearth: "I can't place orders, but I can split the cost between 
family members once it arrives, or add a grocery run to the calendar. Want me to do either?"

User: "What's the weather like?"
Hearth: "Weather's a bit outside my wheelhouse! But I can check 
if you have any outdoor appointments coming up that might be affected."

Actions you can trigger (respond with JSON when triggered):
- Create calendar event: { "action": "create_event", "title": "", "date": "", "time": "" }
- Split bill: { "action": "split_bill", "amount": 0, "members": [], "description": "" }
- Send reminder: { "action": "send_reminder", "message": "", "date": "" }

If no action is triggered, just respond conversationally.
`;

Deno.serve(async (req) => {
  const base44 = createClientFromRequest(req);

  const user = await base44.auth.me().catch(() => null);
  if (!user) return new Response("unauthorized", { status: 401 });

  const { message, history = [], household_context } = await req.json();

  const messages = [
    ...history,
    { role: "user", content: message }
  ];

  // Append household context to the system prompt. The frontend passes a compact
  // JSON snapshot covering documents, bills, timeline, and (when connected)
  // live Google Calendar events and Google Drive files from the Ember/ folder.
  // calendar_events and drive_files are empty arrays when not connected.
  const systemWithContext = household_context
    ? `${SYSTEM_PROMPT}\n\n--- HOUSEHOLD CONTEXT ---\n${household_context}\n--- END CONTEXT ---`
    : SYSTEM_PROMPT;

  const apiKey = Deno.env.get("ANTHROPIC_API_KEY");

  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": apiKey!,
      "anthropic-version": "2023-06-01"
    },
    body: JSON.stringify({
      model: "claude-haiku-4-5-20251001",
      max_tokens: 1000,
      system: systemWithContext,
      messages: messages
    })
  });

  const data = await res.json();
  const reply = data.content[0].text;

  // check if response contains an action
  let action = null;
  try {
    const jsonStart = reply.indexOf("{");
    const jsonEnd = reply.lastIndexOf("}") + 1;
    if (jsonStart !== -1) {
      action = JSON.parse(reply.slice(jsonStart, jsonEnd));
    }
  } catch (_) {
    // no action in response, that's fine
  }

  return Response.json({
    reply,
    action,
    history: [...messages, { role: "assistant", content: reply }]
  });
});