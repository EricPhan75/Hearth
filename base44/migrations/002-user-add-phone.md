# 002 · Add phone to User schema

The profile page saves `phone` via `base44.auth.updateMe({ phone })`. If phone does not persist after save, apply this migration in the Base44 dashboard.

## Prompt to paste into the Base44 dashboard chat — copy verbatim, including the prefix:

> **Schema change only. Update the entity definition in the database and the .jsonc file in GitHub. Do NOT modify any .js, .jsx, .ts, or .tsx files — no helpers, no storage adapters, no pages, no components. Stop after the entity is updated.**
>
> Update the built-in **User** entity schema to add:
> - `phone` (string, optional) — user's contact phone number
>
> Do not change existing fields or RLS. Stop after the User schema is updated.

## After Base44's bot commits:

1. `git pull`
2. Save profile again on `/account` and confirm phone reloads after refresh.
