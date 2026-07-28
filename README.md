# Encrypted Kanban

A collaborative, end-to-end-encrypted Kanban tool. See `docs/` (development plan
and design doc) for the full architecture.

## Monorepo layout

```
apps/api        Hono backend (thin blob store; server only ever sees ciphertext)
apps/web        Vite + React SPA
packages/crypto Pure crypto functions (keys, epochs, encrypt/sign) — no I/O
packages/schema Shared Zod API contract → OpenAPI
```

## Requirements

- Docker + Docker Compose (recommended path, below), **or**
- Node >= 22 and pnpm 10.33.0 (`corepack enable` picks up the pinned version
  automatically) to run everything directly on the host

## Quickstart with Docker (recommended)

```bash
cp .env.example .env   # fill in SERVER_PEPPER (any value is fine for local dev)
make dev                # builds images, applies migrations, starts postgres+api+web
```

`make dev` brings up the whole stack with hot-reload on both `apps/api` and
`apps/web`; after the first build it starts in seconds. `make test` runs the
full suite in an isolated, disposable Postgres + test-runner stack. See
`make help` for every target (`up`, `down`, `logs`, `migrate`, `shell-api`,
`db-shell`, `clean`, `fresh`, ...).

CI (`.github/workflows/ci.yml`) does **not** use Docker — it runs directly on
the GitHub Actions runner against in-process PGlite. The Docker stack here is
for local development and (later) E2E testing.

## Getting started without Docker

```bash
pnpm install
pnpm typecheck
pnpm lint
pnpm test
pnpm dev   # runs apps/api and apps/web in parallel
```

The web app dev-proxies `/health` to the api (see `apps/web/vite.config.ts`,
configurable via `API_HOST`/`PORT`). The api listens on `PORT` (default
`3000`); the web dev server on Vite's default port (`5173`).

## Scripts (root)

| Script                              | Does                                                        |
| ----------------------------------- | ----------------------------------------------------------- |
| `pnpm dev`                          | run api + web in parallel, hot-reloading                    |
| `pnpm build`                        | build all packages/apps that define a `build` script        |
| `pnpm typecheck`                    | `tsc --noEmit` across the workspace                         |
| `pnpm lint`                         | ESLint (flat config) across the workspace                   |
| `pnpm format` / `pnpm format:check` | Prettier write / check                                      |
| `pnpm test`                         | Vitest across all packages/apps that define a `test` script |

## Database migrations

Migrations live in `apps/api/migrations` and run via
[node-pg-migrate](https://github.com/salsita/node-pg-migrate) against `DATABASE_URL`.

```bash
pnpm db:migrate               # apply pending migrations (make migrate does this in Docker)
pnpm --filter @kanban/api db:migrate:create <name>   # scaffold a new migration
```

## Regenerating the OpenAPI contract

```bash
pnpm --filter @kanban/schema gen:openapi
```

Writes `packages/schema/openapi.json` from the shared Zod schemas.
