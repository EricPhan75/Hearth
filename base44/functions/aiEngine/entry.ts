import { createClientFromRequest } from "npm:@base44/sdk@0.7.0";

Deno.serve(async (req) => {
  const base44 = createClientFromRequest(req);

  const user = await base44.auth.me().catch(() => null);
  if (!user) return new Response("unauthorized", { status: 401 });

  const { op, ...args } = await req.json();

  if (op === "classify")            return Response.json(await classify(args.input));
  if (op === "fetch_requirements")  return Response.json(await fetchRequirements(args.goal));
  if (op === "validate")            return Response.json(await validate(args.document, args.requirement));

  return new Response(`unknown op: ${op}`, { status: 400 });
});

async function callClaude(prompt: string, useWebSearch = false) {
  const apiKey = Deno.env.get("ANTHROPIC_API_KEY");

  const body: any = {
    model: "claude-haiku-4-5-20251001",
    max_tokens: 1000,
    messages: [{ role: "user", content: prompt }]
  };

  if (useWebSearch) {
    body.tools = [{ type: "web_search_20250305", name: "web_search" }];
  }

  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": apiKey!,
      "anthropic-version": "2023-06-01"
    },
    body: JSON.stringify(body)
  });

  const data = await res.json();
  const text = data.content.find((b: any) => b.type === "text")?.text ?? "";
  const start = text.indexOf("{");
  const end = text.lastIndexOf("}") + 1;
  return JSON.parse(text.slice(start, end));
}

async function classify(input: string) {
  return await callClaude(`
    The user said: "${input}"
    Return ONLY this JSON:
    {
      "service": "mortgage | immigration | academic | rental | other",
      "provider": "name or null",
      "country": "CA | US | other",
      "goal_summary": "one sentence description"
    }
  `);
}

async function fetchRequirements(goal: string) {
  return await callClaude(`
    Find the official document requirements for: ${goal}
    Search the official government or institution website.
    Return ONLY this JSON:
    {
      "source_url": "",
      "source_name": "",
      "documents": [
        { "id": "doc_1", "name": "", "format": "", "expiry_rule": "", "notes": "" }
      ],
      "deadlines": [
        { "task": "", "date": "", "priority": "high | medium | low", "notify_before_days": 0 }
      ],
      "fees": [
        { "name": "", "amount": "", "currency": "" }
      ]
    }
  `, true);
}

async function validate(document: string, requirement: any) {
  return await callClaude(`
    Requirement: ${JSON.stringify(requirement)}
    Document content: ${document}
    Return ONLY this JSON:
    {
      "valid": true,
      "issues": [],
      "suggestions": [],
      "confidence": "high | medium | low"
    }
  `);
}