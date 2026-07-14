.DEFAULT_GOAL := help

DEV_COMPOSE := docker compose -f docker-compose.yml -f docker-compose.dev.yml
TEST_COMPOSE := docker compose -f docker-compose.test.yml

.PHONY: help dev up down logs ps migrate test test-down lint typecheck build shell-api db-shell clean fresh

help: ## Show this help
	@grep -E '^[a-zA-Z_-]+:.*## ' $(MAKEFILE_LIST) | awk 'BEGIN {FS = ":.*## "}; {printf "  \033[36m%-12s\033[0m %s\n", $$1, $$2}'

dev: ## Build + start the dev stack (postgres, migrate, api, web), following logs
	$(DEV_COMPOSE) up --build

up: ## Start the dev stack detached
	$(DEV_COMPOSE) up --build -d

down: ## Stop and remove the dev stack
	$(DEV_COMPOSE) down

logs: ## Follow dev stack logs
	$(DEV_COMPOSE) logs -f

ps: ## Show dev stack status
	$(DEV_COMPOSE) ps

migrate: ## Re-run migrations against the running dev postgres
	$(DEV_COMPOSE) run --rm migrate

test: ## Run the full test suite in an isolated containerized stack
	$(TEST_COMPOSE) up --build --abort-on-container-exit --exit-code-from test-runner

test-down: ## Tear down the test stack and its volumes
	$(TEST_COMPOSE) down -v

lint: ## Run eslint inside the dev image
	$(DEV_COMPOSE) run --rm --no-deps api pnpm lint

typecheck: ## Run tsc --noEmit across the workspace inside the dev image
	$(DEV_COMPOSE) run --rm --no-deps api pnpm typecheck

build: ## Run the production build inside the dev image
	$(DEV_COMPOSE) run --rm --no-deps api pnpm build

shell-api: ## Open a shell in the running api container
	$(DEV_COMPOSE) exec api sh

db-shell: ## Open a psql shell against the dev postgres
	$(DEV_COMPOSE) exec postgres psql -U $${POSTGRES_USER:-kanban} -d $${POSTGRES_DB:-kanban}

clean: ## Tear down dev + test stacks, drop volumes, remove build artifacts
	$(DEV_COMPOSE) down -v
	$(TEST_COMPOSE) down -v
	rm -rf apps/*/dist packages/*/dist apps/*/node_modules packages/*/node_modules node_modules

fresh: clean ## clean + rebuild images from scratch + start dev stack
	$(DEV_COMPOSE) build --no-cache
	$(MAKE) dev
