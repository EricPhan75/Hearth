# CLAUDE.md

This file tells **Claude Code** (claude.ai/code) — and any teammate reading it — exactly how to work in this repo without breaking things. Some of us have never touched Base44 before. Read this top to bottom **once** before your first commit.

---

## What this project runs on

**Base44** is the hosting platform. It gives us four things:

1. **A hosted Vite + React frontend** — auto-deployed from this git repo.
2. **An entity database** (think hosted Postgres) — schema lives in `base44/entities/*.jsonc`.
3. **Cloud functions** (Deno workers) — code in `base44/functions/<name>/entry.ts`, auto-deployed from this repo.
4. **Auth + RLS** — Base44 handles user login and row-level security for entity reads/writes.

```
GitHub repo  ──┐                    ┌── Entity DB (rows)
               ├──> Base44 app ────┤
.env.local ────┘                    └── Cloud functions (Deno)
```

You write code in this repo, push to the watched branch, Base44 redeploys. That's the loop.

---

## First-time setup (do this before anything else)

1. Get the **Base44 app ID** and an **access token** from whoever set up the app (in Base44 dashboard → Settings).
2. Create `.env.local` at the repo root:
   ```
   VITE_BASE44_APP_ID=<paste here>
   VITE_BASE44_ACCESS_TOKEN=<paste here>
   ```
   This file is gitignored. Never commit it.
3. `npm install`
4. `npm run dev` — should boot on `localhost:5173` (or whatever the project uses).
5. Open the deployed Base44 URL once to confirm you're a logged-in member of the app.

If `base44.auth.me()` returns null in the browser, you're not logged into the Base44 app — go to the deployed URL, sign in, then come back.

---

## 🚨 The Migration Ritual (read this every time you change the schema)

**Schema changes do NOT happen via code edits.** They happen by pasting a prompt into Base44's AI chat in the dashboard. Base44 then:
- Updates the entity in its database
- Pushes the updated `.jsonc` file to GitHub on your behalf

If you skip the ritual or get the prompt wrong, Base44's bot will helpfully write parallel React/JS implementations of helpers, storage adapters, and UI components — which will collide with the code we manage in git. This is the #1 way new teammates accidentally trash the repo.

### The exact prompt prefix — copy-paste this verbatim

Every migration prompt you paste into Base44 chat **must start with this block**:

> **Schema change only. Update the entity definition in the database and the .jsonc file in GitHub. Do NOT modify any .js, .jsx, .ts, or .tsx files — no helpers, no storage adapters, no pages, no components. Stop after the entity is updated.**

Then, under that block, describe the schema change in plain English. Example:

> **Schema change only. Update the entity definition in the database and the .jsonc file in GitHub. Do NOT modify any .js, .jsx, .ts, or .tsx files — no helpers, no storage adapters, no pages, no components. Stop after the entity is updated.**
>
> Add a new entity called `Lead` with fields:
> - `email` (string, required)
> - `source` (string, required, enum: `landing_page`, `referral`, `manual`)
> - `status` (string, default `"new"`, enum: `new`, `contacted`, `qualified`, `dropped`)
> - `notes` (string, optional, long-text)
>
> Add row-level security: any authenticated user can create; only the row's `created_by_id` user can read/update/delete.

### The Claude Code workflow when a teammate asks for a schema change

When a teammate says "add a field to X" or "create entity Y", Claude Code should:

1. **Write the migration prompt as a file** under `base44/migrations/NNN-short-name.md` (next sequential 3-digit number — check the folder first, also check any parallel worktrees teammates might have open).
2. **Hand the prompt text to the human** in the chat so they can paste it into Base44 dashboard chat themselves. Claude cannot apply the migration — only a human with dashboard access can.
3. **Wait for the human to confirm** the migration applied and the `.jsonc` file appeared in the repo (Base44's bot will push a commit).
4. **Pull the bot's commit** before writing any code that consumes the new field: `git pull`.
5. **Only then** write the application code (UI, helpers, function logic) that uses the new field — in this git repo, never via Base44 chat.

### What to NEVER do via Base44 chat

- Write or modify React components, pages, helpers, storage adapters, services.
- Edit cloud function code.
- "Implement the feature" — chat is for schema only.

If Base44 chat asks "should I also build the UI for this?" → say **no**, always.

---

## Entity files (`base44/entities/*.jsonc`)

- One file per entity. `.jsonc` = JSON with comments.
- **Every entity needs an `"rls"` block.** No exceptions. Missing RLS = anyone in any account can read everything.
- Schema fields, enums, defaults, required-ness — all defined here.
- **Don't hand-edit** these files. They're managed by Base44's bot via the migration ritual above. If you hand-edit, the next migration will conflict.

If you spot an entity file without an `rls` block, treat that as a bug and open a migration to add one before shipping.

---

## Cloud functions (`base44/functions/<name>/entry.ts`)

### The shape that actually deploys

```ts
// base44/functions/myFunction/entry.ts
import { createClientFromRequest } from "npm:@base44/sdk@0.7.0";  // pin EXACT version

Deno.serve(async (req) => {
  const base44 = createClientFromRequest(req);

  // 1. Authenticate FIRST. Never trust the request body for identity.
  const user = await base44.auth.me().catch(() => null);
  if (!user) return new Response("unauthorized", { status: 401 });

  // 2. Parse body. Query strings and custom headers get stripped — body only.
  const { op, ...args } = await req.json();

  // 3. Op-dispatch: one function hosts many actions. Keeps deploy surface small.
  if (op === "ping")    return Response.json({ ok: true, user: user.email });
  if (op === "create")  return Response.json(await createLead(base44, user, args));
  if (op === "list")    return Response.json(await listLeads(base44, user, args));

  return new Response(`unknown op: ${op}`, { status: 400 });
});
```

### Hard rules (break any of these → silent deploy failure or runtime 500)

1. **NO sibling imports.** `import { x } from "../shared/helpers.ts"` deploys "successfully" then 404s at runtime as `deploymentNotFound`. Inline the helper or use `npm:` packages. Each function folder is self-contained.
2. **NO top-level throws.** Anything outside `Deno.serve` that throws kills the deploy silently. Wrap risky construction in try/catch or defer it inside the handler.
3. **NO unset env var references at module load.** If you do `const client = new Foo({ key: Deno.env.get("FOO_KEY") })` at the top of the file and `FOO_KEY` isn't set in the Base44 dashboard, the function silently fails to cold-boot. Always read env vars **inside** the handler, or guard the construction.
4. **Pin npm versions exactly.** `npm:foo@1.2.3`, never `npm:foo` or `npm:foo@latest`. Floating versions = surprise breakage on next deploy.
5. **Body-only params.** Query strings, custom headers, and URL paths get dropped. Everything goes through `await req.json()`.
6. **Auth check at the top.** Always `await base44.auth.me()` before doing anything. Return 401 if missing.

### Calling a cloud function from the frontend

```js
import { createClient } from "@base44/sdk";
const base44 = createClient({ appId: import.meta.env.VITE_BASE44_APP_ID });

const { data } = await base44.functions.myFunction({ op: "create", email: "x@y.com" });
```

That's it. Session cookie attaches automatically.

---

## Secrets

| Where it lives | What it's for | How to read it |
|---|---|---|
| `.env.local` (gitignored) | Frontend dev — `VITE_*` vars + access token | `import.meta.env.VITE_X` |
| Base44 dashboard → Environment Variables | Cloud function secrets (API keys, etc.) | `Deno.env.get("X")` inside the handler |

**Never** put a secret in code, in an entity, or in a comment. **Never** expose a non-`VITE_`-prefixed secret to the browser. If you add a new secret, tell the team in chat so everyone adds it to their dashboard.

---

## Deploying & verifying

```bash
git push   # to whatever branch Base44 is configured to watch (usually main)
```

Base44 will redeploy automatically. **But "merged ≠ deployed"** — Base44 occasionally silently fails to redeploy a function. Always verify:

1. Wait ~30-60 seconds after push.
2. **Cold-invoke** the function — hit it from the app or curl it — and confirm the new behavior is live.
3. If old behavior persists, check the Base44 dashboard's deploy log; you may need to manually retrigger.

Add `npm run check:functions` to your pre-push habit if the project has it — it catches syntax errors and sibling-import deploy-killers that Base44 won't tell you about until it's too late.

---

## Coordination (multiple devs / multiple Claude Code sessions)

We have N people pushing to this repo and possibly multiple Claude Code instances open at once. To avoid stepping on each other:

1. **Migration numbers are first-come, first-served.** Before picking `base44/migrations/NNN-...`, check the folder AND ask in chat if anyone else has a migration in flight. Two devs with the same number = merge conflict + deploy chaos.
2. **One person owns the schema migration at a time.** If you're writing a migration prompt, say so in chat. Others should wait for the bot's commit to land before starting theirs.
3. **Frontend changes can parallelize freely** — work on separate files/components and merge normally.
4. **Cloud function changes need light coordination** — if two people edit the same `entry.ts` op-dispatcher, coordinate on who merges first.
5. **Branch naming**: `<your-name>/<short-description>` (e.g. `brett/lead-form-validation`).
6. **PRs over direct pushes to main** when possible — gives the team a chance to spot a missing `auth.me()` or RLS gap.

---

## What Claude Code should ALWAYS do

- Before editing a cloud function: re-read this file's "Hard rules" section.
- Before any schema change: write the migration prompt to `base44/migrations/NNN-...md` and hand the text to the human to paste.
- Before pushing: run `npm run lint` and `npm run check:functions` (if they exist).
- After pushing: tell the human to cold-invoke the deployed function to confirm it's live.
- When asked to add a feature touching a new entity field: confirm the migration has been applied (the `.jsonc` reflects the new field in the current branch) BEFORE writing the consuming code.

## What Claude Code should NEVER do

- Hand-edit `base44/entities/*.jsonc` files.
- Skip the migration prompt prefix.
- Write code in Base44's dashboard chat. (Chat is schema-only.)
- Commit `.env.local` or any secret.
- Use sibling imports in cloud functions.
- Use unpinned npm versions in cloud functions.
- Trust `req.body.<anything>` for the user's identity — always `base44.auth.me()`.
- Ship a cloud function that mutates entities without a `base44.auth.me()` check at the top.

---

## Quick reference: common tasks

**"Add a new field to the Lead entity"**
1. Write `base44/migrations/003-lead-add-phone.md` with the schema-only prompt.
2. Hand the prompt to the human → they paste into Base44 chat.
3. Wait for bot's commit → `git pull`.
4. Update UI/functions to read/write the new field.

**"Add a new cloud function"**
1. Create `base44/functions/newFunc/entry.ts` using the template shape above.
2. Push, wait, cold-invoke to confirm deploy.
3. Call from frontend via `base44.functions.newFunc({ ... })`.

**"Add a new secret"**
1. Add to Base44 dashboard → Environment Variables.
2. Tell the team in chat.
3. Read with `Deno.env.get("X")` **inside** the function handler (never at module top).

**"Call an external API from a cloud function"**
1. Read API key from `Deno.env.get(...)` inside the handler.
2. Use plain `fetch()` — Deno has it built in.
3. Wrap in try/catch and return a friendly error to the frontend.

---

If something in this file is wrong or stale, fix it in the same PR as the code change that revealed the gap. This doc is the team's shared brain — keep it current.
