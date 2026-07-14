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

- Node >= 22
- pnpm 10.33.0 (`corepack enable` will pick up the pinned version automatically)

## Getting started

```bash
pnpm install
pnpm typecheck
pnpm lint
pnpm test
pnpm dev   # runs apps/api and apps/web in parallel
```

The web app dev-proxies `/health` to the api (see `apps/web/vite.config.ts`).
The api listens on `PORT` (default `3000`); the web dev server on Vite's default
port (`5173`).

## Scripts (root)

| Script                              | Does                                                        |
| ----------------------------------- | ----------------------------------------------------------- |
| `pnpm dev`                          | run api + web in parallel, hot-reloading                    |
| `pnpm build`                        | build all packages/apps that define a `build` script        |
| `pnpm typecheck`                    | `tsc --noEmit` across the workspace                         |
| `pnpm lint`                         | ESLint (flat config) across the workspace                   |
| `pnpm format` / `pnpm format:check` | Prettier write / check                                      |
| `pnpm test`                         | Vitest across all packages/apps that define a `test` script |

## Regenerating the OpenAPI contract

```bash
pnpm --filter @kanban/schema gen:openapi
```

Writes `packages/schema/openapi.json` from the shared Zod schemas.
