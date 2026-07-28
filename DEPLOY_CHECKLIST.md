# Deploy Checklist — what only YOU can do

Code wiring is in place. These steps require you to be logged into the Base44 dashboard (Claude can't do them).

App: `acrid-docu-pulse-flow` · App ID `6a131382ed0defa5a375db50`

---

## 1. Set the Anthropic API key (REQUIRED — chat is dead without it)

Base44 dashboard → your app → **Environment Variables** (or "Secrets" / "Server settings", depending on UI version).

| Key | Value |
|---|---|
| `ANTHROPIC_API_KEY` | `sk-ant-…` (from your Anthropic console) |

⚠️ **Do not ask the dashboard chat to set this.** Chat is for schema changes only. Env vars are set in the dedicated panel.

## 2. Retrigger function deploy

After setting the env var, the 4 cloud functions still need to actually deploy. Right now they're listed but the runtime says "not found." In the dashboard:

- Find a "redeploy" / "rebuild" / "sync from GitHub" button for the app.
- If there's a per-function deploy log: open each of `hearthChat`, `uploadDoc`, `notifications`, `aiEngine` and look for failure reasons (missing env var is the most common — that's why step 1 comes first).

## 3. Verify deploy worked (cold-invoke)

Replace `<YOUR_TOKEN>` with your access token (decode from localStorage if you don't have it).

```bash
# hearthChat — should return a JSON object with a 'reply' field
curl -X POST 'https://acrid-docu-pulse-flow.base44.app/api/functions/hearthChat' \
  -H 'Authorization: Bearer <YOUR_TOKEN>' \
  -H 'Content-Type: application/json' \
  -d '{"message":"hi","history":[]}'

# notifications — should return {"notifications":[...]}
curl -X POST 'https://acrid-docu-pulse-flow.base44.app/api/functions/notifications' \
  -H 'Authorization: Bearer <YOUR_TOKEN>' \
  -H 'Content-Type: application/json' \
  -d '{}'

# uploadDoc — will FAIL until step 4 runs (Document enum is wrong)
curl -X POST 'https://acrid-docu-pulse-flow.base44.app/api/functions/uploadDoc' \
  -H 'Authorization: Bearer <YOUR_TOKEN>' \
  -H 'Content-Type: application/json' \
  -d '{"title":"Test","file_url":"https://example.com/x.pdf","file_text":"hydro bill march"}'
```

If any of these still return `"Backend function 'X' not found or not deployed"` — the deploy didn't take. Check the build log for that function.

## 4. (Optional, post-demo) Fix the Document entity schema

The current `Document` entity has the wrong category enum and no RLS. This makes `uploadDoc` fail at write time. Migration prompt is ready at `base44/migrations/001-document-fix.md` — open it, copy the bolded prompt verbatim, paste into Base44 dashboard chat.

**Demo doesn't require this** — the Vault/Timeline/Bills pages all read from hardcoded `src/lib/hearthData.js`, not from the Document entity. The upload flow has graceful fallback (UploadAnimation calls `uploadDoc` fire-and-forget; if it fails the visual demo still proceeds).

## 5. After deploy is verified, refresh the app

`http://localhost:5173` — Ember's chat will now go through the real `hearthChat` cloud function and answer questions using the household context (members, documents, bills, upcoming items) sent from the frontend.

Try in the chat:
- "when does my passport expire?" → should answer "August 2026" (from `DOCUMENTS` context)
- "who owes who?" → should reference David & Sarah from BILLS
- "what's coming up this week?" → should mention Emma's dentist + hydro bill

---

## What's wired on the code side already (no action needed)

- ✅ `EmberChat.jsx:60` calls `base44.functions.hearthChat({ message, history, household_context })`
- ✅ `household_context` includes filtered docs/bills/timeline/members per the active profile
- ✅ `hearthChat/entry.ts` appends `household_context` to its system prompt
- ✅ `UploadAnimation.jsx` calls `base44.functions.uploadDoc()` fire-and-forget on mount
- ✅ `Timeline.jsx` calls `base44.functions.notifications()` on mount, falls back to static nudge on error
- ✅ Quick-reply chips in Ember's speech bubble dispatch the `ember-ask` event → routed into the chat modal

## What's deferred (don't worry about for the hackathon demo)

- `aiEngine` function — wired in code (would power immigration / requirement-fetching flows) but no UI calls it yet. Deploy doesn't hurt to have but no demo wiring.
- IntegrationStatusBar — depends on `VITE_CONNECTOR_GOOGLE_CALENDAR` / `_DRIVE` env vars (not set). Renders as "unconfigured" — not blocking.
- Real entity-backed Vault/Timeline/Bills — pages still read `hearthData.js`. Migration to real entities is post-hackathon work.
