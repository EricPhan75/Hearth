import { createClientFromRequest } from "npm:@base44/sdk@0.7.0";

Deno.serve(async (req) => {
  const base44 = createClientFromRequest(req);

  const user = await base44.auth.me().catch(() => null);
  if (!user) return new Response("unauthorized", { status: 401 });

  const { title, file_url, file_text } = await req.json();

  const category = await categorize(file_text, title);

  const doc = await base44.entities.Document.create({
    title,
    file_url,
    category,
    status: "collected",
    notes: "",
    created_by_id: user.id
  });

  return Response.json({ success: true, document: doc, category });
});

async function categorize(text: string, title: string): Promise<string> {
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
      max_tokens: 100,
      messages: [{
        role: "user",
        content: `
          Document title: "${title}"
          Document content: "${text?.slice(0, 1000)}"
          
          Categorize this document. Return ONLY one word:
          ids, insurance, housing, utilities, financial, medical, vehicle, or family
        `
      }]
    })
  });

  const data = await res.json();
  const raw = data.content[0].text.trim().toLowerCase();
  const valid = ["ids", "insurance", "housing", "utilities", "financial", "medical", "vehicle", "family"];
  return valid.includes(raw) ? raw : "ids";
}