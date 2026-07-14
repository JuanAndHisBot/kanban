# syntax=docker/dockerfile:1

FROM node:22-bookworm-slim AS base
RUN corepack enable && corepack prepare pnpm@10.33.0 --activate
WORKDIR /repo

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
EXPOSE 5173
CMD ["pnpm", "--filter", "@kanban/web", "dev"]

FROM deps AS build
COPY . .
RUN pnpm --filter @kanban/web build

FROM nginx:1.27-alpine AS prod
COPY --from=build /repo/apps/web/dist /usr/share/nginx/html
COPY apps/web/nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
