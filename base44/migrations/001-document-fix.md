# 001 · Fix Document entity

The current `Document` entity uses generic category labels (school/work/personal/other) that don't match what `uploadDoc` writes or what the frontend categorizes by. This migration fixes the enum, adds the `expiry_date` field that `notifications` reads, adds `created_by_id` (so we can owner-filter), and adds the missing RLS block.

## Prompt to paste into the Base44 dashboard chat — copy verbatim, including the prefix:

> **Schema change only. Update the entity definition in the database and the .jsonc file in GitHub. Do NOT modify any .js, .jsx, .ts, or .tsx files — no helpers, no storage adapters, no pages, no components. Stop after the entity is updated.**
>
> Update the existing entity `Document` so it matches this exact shape:
>
> - `title` (string, required)
> - `category` (string, required, enum: `ids`, `insurance`, `housing`, `utilities`, `financial`, `medical`, `vehicle`, `family`)
> - `status` (string, default `"collected"`, enum: `pending`, `collected`, `reviewed`)
> - `notes` (string, optional, long-text)
> - `file_url` (string, optional)
> - `expiry_date` (string, optional, ISO date format `YYYY-MM-DD`)
> - `visibility` (string, default `"shared"`, enum: `shared`, `admin`, `private`)
> - `created_by_id` (string, required, set automatically to the user's id on create)
>
> Add row-level security (RLS):
> - Any authenticated user can create.
> - Read: the row's `created_by_id` user always; if `visibility = "shared"` anyone authenticated; if `visibility = "admin"` users with the Admin role only.
> - Update / delete: only the row's `created_by_id` user.

## After Base44's bot commits the updated `.jsonc`:

1. `git pull` to bring the bot's commit into your branch.
2. Cold-invoke `uploadDoc` to confirm Document.create no longer fails on the enum:
   ```bash
   curl -X POST 'https://acrid-docu-pulse-flow.base44.app/api/functions/uploadDoc' \
     -H 'Authorization: Bearer <YOUR_TOKEN>' \
     -H 'Content-Type: application/json' \
     -d '{"title":"Test","file_url":"https://example.com/x.pdf","file_text":"hydro bill march"}'
   ```
   Expect: `{"success":true,"document":{...},"category":"utilities"}`
