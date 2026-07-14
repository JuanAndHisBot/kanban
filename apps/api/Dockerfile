# syntax=docker/dockerfile:1

# Shared base: pin the same pnpm version as the repo's packageManager field.
FROM node:22-bookworm-slim AS base
RUN corepack enable && corepack prepare pnpm@10.33.0 --activate
WORKDIR /repo

# Install the full workspace once; every downstream stage reuses this layer.
FROM base AS deps
COPY pnpm-workspace.yaml package.json pnpm-lock.yaml ./
COPY apps/api/package.json apps/api/package.json
COPY apps/web/package.json apps/web/package.json
COPY packages/crypto/package.json packages/crypto/package.json
COPY packages/schema/package.json packages/schema/package.json
RUN pnpm install --frozen-lockfile

# Dev: source is bind-mounted over this at runtime (see docker-compose.dev.yml);
# the COPY here just makes `docker run` work standalone too.
FROM deps AS dev
COPY . .
EXPOSE 3000
CMD ["pnpm", "--filter", "@kanban/api", "dev"]

# Prod: packages/crypto and packages/schema are TS-native workspace packages
# with no compiled output yet, so the api runs via tsx (no watch) rather than
# a tsc build + plain `node`. This backend is a thin blob store slated for a
# Rust rewrite (see design doc 2.1); it isn't worth a bundling pipeline now.
FROM deps AS prod
COPY . .
ENV NODE_ENV=production
EXPOSE 3000
CMD ["pnpm", "--filter", "@kanban/api", "start"]
