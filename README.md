# peroxix

A monorepo containing web frontends, an API server, and tooling used by the Peroxix projects.

## Overview

- Frontend apps: `quantofix` and `mockup-sandbox` (Vite + React/TypeScript)
- API server: `artifacts/api-server` (Node/TypeScript)
- Utilities: `lib`, `api-client-react`, `api-zod`, and database schema under `db`

## Quick start

1. Install dependencies (recommended: pnpm):

```bash
pnpm install
```

2. Run a frontend app (example: Quantofix):

```bash
pnpm --filter quantofix dev
```

Or use the workspace task (in VS Code): Run the `Dev: Quantofix` task.

3. Build or deploy (example script names in `package.json` and `scripts/`):

```bash
pnpm run build
pnpm run deploy:quantofix:node
```

## Project layout

- `quantofix/` — Quantofix landing app (Vite + React)
- `mockup-sandbox/` — component sandbox + previews
- `artifacts/api-server/` — API server source and build script
- `lib/`, `api-client-react/`, `api-zod/` — shared libraries and generated API clients
- `db/` — Drizzle schema and DB config
- `scripts/` — deployment and helper scripts

## Contributing

1. Create a feature branch.
2. Run linters and formatters: `pnpm run format`.
3. Open a PR with a clear description and related issues.

## Next steps

- Add a `LICENSE` if the repo will be public.
- Add CI (GitHub Actions) to run tests and linters.

---

Generated and added by an automated assistant.
Project cleanup and deploy instructions

Quick deploy (from repo root):

- Using Node script (cross-platform):

```bash
npm run deploy:quantofix:node
# or with explicit firebase project
npm run deploy:quantofix:node -- --project your-firebase-project-id
```

- Using PowerShell (Windows):

```powershell
npm run deploy:quantofix
```

Notes:

- Vite output for `artifacts/quantofix` is configured to `dist/public` (see `artifacts/quantofix/vite.config.ts`).
- Firebase hosting `public` is set to `artifacts/quantofix/dist/public` in `firebase.json`.
- If you use `pnpm`, run `pnpm approve-builds` once to allow native build scripts (esbuild) when prompted.

## CI / GitHub Actions

This repository includes a GitHub Actions workflow that builds `artifacts/quantofix` and deploys to Firebase Hosting on push to `main` or via manual dispatch.

Requirements:

- Set repository secret `FIREBASE_TOKEN` (create a CI token with `firebase login:ci` and add it in GitHub Settings → Secrets).

The workflow file is at `.github/workflows/firebase-hosting-deploy.yml`.

## Developer quickstart

Open the repository in VS Code. Recommended actions:

- Run the dev server for the site:

  ```bash
  npm run dev:quantofix
  ```

- Format codebase:

  ```bash
  npm run format
  ```

- Run deploy locally (uses firebase-tools via npx):
  ```bash
  npm run deploy:quantofix:node
  ```

VS Code tasks are configured (Tasks → Run Task) for Dev / Deploy / Format.

Cleanup:

- A `cleanup` branch and backups were created. Backups are under `artifacts/Quantofix-Landing-Page-backups`.
