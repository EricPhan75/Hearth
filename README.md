# questos_hackathon

A React + Vite frontend app built on the [Base44](https://base44.com) platform. Uses Tailwind CSS, Radix UI (shadcn), React Router, and React Query. The backend/API is hosted by Base44 — there is no custom server to run locally.

## Prerequisites

- Node.js v18+
- npm

## Setup

**1. Install dependencies**

```bash
npm install
```

**2. Configure environment variables**

Create a `.env.local` file in the project root:

```
VITE_BASE44_APP_ID=6a131382ed0defa5a375db50
VITE_BASE44_APP_BASE_URL=<your backend URL from Base44>
```

`VITE_BASE44_APP_ID` is already known (see `base44/.app.jsonc`). Get `VITE_BASE44_APP_BASE_URL` from your [Base44 dashboard](https://app.base44.com) — it's the hosted backend URL for this app (e.g. `https://your-app-name-xxxxxxxx.base44.app`).

**3. Start the dev server**

```bash
npm run dev
```

Vite starts at `http://localhost:5173` with hot module replacement — file changes reflect in the browser instantly, no manual rebuild needed.

## Scripts

| Command | Purpose |
|---|---|
| `npm run dev` | Start local dev server with HMR |
| `npm run build` | Production build → `./dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Run ESLint |
| `npm run lint:fix` | Auto-fix lint issues |
| `npm run typecheck` | Run TypeScript type checking |

## Publishing changes

Push to the repo (`git push`), then open [Base44.com](https://base44.com) and click **Publish**. The platform picks up changes from git and deploys them to the hosted app.

## Docs & Support

- Base44 GitHub integration docs: https://docs.base44.com/Integrations/Using-GitHub
- Support: https://app.base44.com/support
