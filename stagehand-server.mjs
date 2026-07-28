// Local Stagehand companion server for the Hearth app.
//
// Uses Stagehand V3 API. POST /run {provider, email, password} launches a
// REAL local Chrome window (system Chrome — not bundled Chromium, to dodge
// macOS Gatekeeper/Cursor sandbox), drives the provider's login flow, and
// extracts recent bills.

import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import fs from "fs";
import { fileURLToPath } from "url";
import path from "path";
import { z } from "zod";
import { Stagehand } from "@browserbasehq/stagehand";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.join(__dirname, ".env.local") });

const PORT = process.env.STAGEHAND_PORT || 3001;
const ANTHROPIC_KEY = process.env.ANTHROPIC_API_KEY;

// Use the user's installed Chrome if available — it's already signed and
// trusted by macOS, avoiding the Gatekeeper / Cursor sandbox block on the
// Playwright-bundled Chromium. Fallback to bundled if Chrome isn't found.
function resolveChromeExecutable() {
  const candidates = [
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/Applications/Chromium.app/Contents/MacOS/Chromium",
    "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge",
    "/Applications/Arc.app/Contents/MacOS/Arc",
  ];
  for (const p of candidates) {
    if (fs.existsSync(p)) return p;
  }
  return undefined;
}
const CHROME_PATH = resolveChromeExecutable();

if (!ANTHROPIC_KEY) {
  console.warn("⚠️  ANTHROPIC_API_KEY not set in .env.local — Stagehand will fail.");
}

const PROVIDERS = {
  "toronto-hydro": {
    name: "Toronto Hydro",
    loginUrl: "https://css.torontohydro.com/account-online/",
  },
  "enbridge-gas": {
    name: "Enbridge Gas",
    loginUrl: "https://enbridgegas.com/login",
  },
};

const app = express();
app.use(cors());
app.use(express.json({ limit: "1mb" }));

app.get("/health", (_req, res) => {
  res.json({
    ok: true,
    has_key: !!ANTHROPIC_KEY,
    providers: Object.keys(PROVIDERS),
    chrome_path: CHROME_PATH || "bundled-chromium-fallback",
  });
});

app.post("/run", async (req, res) => {
  const { provider: providerId, email, password } = req.body || {};
  const provider = PROVIDERS[providerId];
  if (!provider) return res.status(400).json({ error: `unknown provider: ${providerId}` });
  if (!ANTHROPIC_KEY)  return res.status(500).json({ error: "ANTHROPIC_API_KEY missing on server" });
  if (!email || !password) return res.status(400).json({ error: "email and password required" });

  console.log(`[stagehand] starting ${provider.name} session for ${email.slice(0, 3)}…`);
  console.log(`[stagehand] using browser: ${CHROME_PATH || "bundled chromium"}`);

  let stagehand;
  try {
    stagehand = new Stagehand({
      env: "LOCAL",
      verbose: 1,
      modelName: "claude-haiku-4-5-20251001",
      modelClientOptions: { apiKey: ANTHROPIC_KEY },
      localBrowserLaunchOptions: {
        headless: false,
        ...(CHROME_PATH ? { executablePath: CHROME_PATH } : {}),
        viewport: { width: 1280, height: 800 },
      },
      domSettleTimeoutMs: 8000,
    });

    await stagehand.init();

    // V3 API: act() handles navigation via natural language.
    await stagehand.act(`Navigate the browser to ${provider.loginUrl}`);
    await stagehand.act(`Type the email "${email}" into the email or username input field on this page.`);
    await stagehand.act(`Type the password "${password}" into the password input field.`);
    await stagehand.act(`Click the Sign In / Log In button to submit the login form.`);

    // Give the dashboard a moment to load
    await new Promise((r) => setTimeout(r, 3000));

    await stagehand.act(
      `If not already on it, navigate to the billing history or statements page where the recent bills are listed.`
    );

    const result = await stagehand.extract(
      "Extract the most recent 3 bill statements visible. For each, capture the billing period (e.g. 'March 2026'), the amount due as a dollar number, and the due date.",
      z.object({
        bills: z.array(
          z.object({
            period: z.string(),
            amount: z.string(),
            dueDate: z.string().optional(),
          })
        ),
      })
    );

    const bills = result?.bills ?? [];
    console.log(`[stagehand] extracted ${bills.length} bills`);

    await stagehand.close();
    return res.json({ ok: true, provider: providerId, bills });
  } catch (err) {
    console.error("[stagehand] error", err?.message || err);
    try { await stagehand?.close({ reason: "error" }); } catch {}
    return res.status(500).json({ ok: false, error: String(err?.message || err) });
  }
});

app.listen(PORT, () => {
  console.log(`✅ Stagehand companion server on http://localhost:${PORT}`);
  console.log(`   Chrome: ${CHROME_PATH || "bundled chromium (Gatekeeper may block)"}`);
});
