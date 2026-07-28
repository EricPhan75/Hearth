# Running Ember/Hearth without Base44

This project was built on Base44 (which hosted the backend). It has been rewired
to run fully off Base44 for free:

- **Auth** is stubbed — the deployed app is open; every visitor is a guest.
- **The UI** renders from built-in demo data (`src/lib/hearthData.js`), so it
  works with no backend.
- **The AI chat** now calls your own Cloudflare Worker (`worker/hearthChat.worker.js`),
  a faithful port of the original Base44 `hearthChat` function.
- **Uploads / notifications** are stubbed so the UI degrades cleanly (no errors).

What changed, exactly:
- `src/api/base44Client.js` — replaced the Base44 SDK with a small local shim.
- `src/lib/AuthContext.jsx` — removed the Base44 login probe.
- `vite.config.js` — removed the Base44 build plugin, added the `@` → `src` alias.
- `worker/` — new Cloudflare Worker for chat.

---

## Prerequisites (all free)

- Node.js 18+
- A free Cloudflare account
- Wrangler (Cloudflare's CLI): `npm i -g wrangler` or use `npx wrangler`
- A model API key for chat (see the cost note in Part 1)

---

## Part 1 — Deploy the chat Worker (free tier)

```bash
cd worker
npx wrangler login                 # opens browser once
npx wrangler secret put LLM_API_KEY   # paste your model key when prompted
npx wrangler deploy
```

Wrangler prints a URL like `https://hearth-chat.<your-subdomain>.workers.dev`.
Copy it — that's your chat endpoint for Part 2.

Quick test:
```bash
curl -X POST https://hearth-chat.<your-subdomain>.workers.dev \
  -H 'Content-Type: application/json' \
  -d '{"message":"when does my passport expire?","history":[],"household_context":"{}"}'
```
Expect JSON with a `reply` field.

**Cost note.** The Worker itself is free (Cloudflare's free tier is 100k
requests/day). The default model call goes to the Anthropic API, which is
**pay-per-use** — no subscription, roughly a fraction of a cent per message on
`claude-haiku-4-5`. To avoid any model cost:
- Run a local model with **Ollama** on your home lab and expose it through your
  existing Cloudflare Tunnel, then edit the `fetch(...)` block in
  `worker/hearthChat.worker.js` to call it, or
- Point it at a free-tier provider (Groq, Google AI Studio). Those use a
  different request/response format than Anthropic, so adapt the `fetch` block
  and the `data.content[0].text` line accordingly.

The model endpoint, model name, and CORS origin are all env-driven — see the
comments at the top of the Worker file.

---

## Part 2 — Deploy the frontend (free, Cloudflare Pages)

### Option A — connect your GitHub repo (recommended)
1. Push these changes to your existing GitHub repo.
2. Cloudflare dashboard → **Workers & Pages** → **Create** → **Pages** →
   **Connect to Git** → pick the repo.
3. Build settings:
   - Framework preset: **Vite**
   - Build command: `npm run build`
   - Output directory: `dist`
4. Add an environment variable:
   - `VITE_CHAT_ENDPOINT` = the Worker URL from Part 1
5. Deploy. You get a `https://<project>.pages.dev` URL.

### Option B — build locally and upload
```bash
# from the project root
cp env.example .env.local          # then set VITE_CHAT_ENDPOINT=<worker url>
npm install
npm run build
npx wrangler pages deploy dist
```

### After the site is live — lock down CORS
Set the Worker's allowed origin to your Pages URL and redeploy:
```bash
cd worker
npx wrangler deploy --var ALLOW_ORIGIN:https://<project>.pages.dev
```
(or edit `ALLOW_ORIGIN` in `worker/wrangler.toml`).

---

## Local development

```bash
cp env.example .env.local          # set VITE_CHAT_ENDPOINT if you want live chat
npm install
npm run dev                        # http://localhost:5173
```
Leave `VITE_CHAT_ENDPOINT` blank to browse the UI; chat then shows a placeholder
reply instead of calling a model.

---

## Security notes

- The model key lives **only** in the Worker (Cloudflare secret), never in the
  frontend. Do not put it in a `VITE_`-prefixed variable — Vite inlines those
  into the public browser bundle.
- The demo `ALLOW_ORIGIN` is `*`. Set it to your exact Pages origin in
  production so other sites can't call your Worker on your key's dime.
- The bundled sample documents contain **synthetic** personal data (fake names,
  IDs, policy numbers). Fine to publish; don't add real documents to a public,
  auth-less deployment.
