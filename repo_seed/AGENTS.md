# AGENTS.md: Forge

Forge is a web AI assistant (like ChatGPT/Claude) running on the DeepSeek API, with a per-user Linux sandbox for working with files of almost any format. Product, architecture, design and persona docs live in `docs/` and `persona/`. Read `docs/04_architecture.md` and `docs/06_design.md` before your first task.

## Stack
pnpm + Turborepo monorepo. TypeScript strict everywhere.
- `apps/web`: Next.js (App Router), Tailwind, shadcn/ui
- `apps/agent`: Fastify service, agent loop, SSE streaming
- `packages/db` (Drizzle + PostgreSQL), `packages/shared` (zod schemas, types), `packages/llm`, `packages/sandbox`, `packages/persona`
- Redis (BullMQ, rate limits), S3-compatible storage (MinIO locally)
- Local dev: `docker compose -f infra/docker-compose.yml up -d` then `pnpm dev`

## Commands
- `pnpm dev`, `pnpm build`, `pnpm lint`, `pnpm typecheck`, `pnpm test`, `pnpm test:e2e`
- `pnpm db:generate`, `pnpm db:migrate`
Run lint, typecheck and tests before declaring a task done.

## Working rules
1. One prompt = one task = one branch = one PR. Do not start the next task's work.
2. Each prompt ends with "Done when". Prove each point (test output, screenshot via Playwright, command output) in the PR description.
3. Before using a library API, check its current docs (Context7 MCP if available). Do not guess APIs.
4. No secrets in code or git. Config via env vars, documented in `.env.example`.
5. Never weaken security, validation, auth or rate limits to make something work.
6. Brand name, colors and copy come from `packages/shared/src/brand.ts` and design tokens. Never hardcode "Forge" or hex colors in components.
7. All user-facing text goes through i18n (`ru` default, `en` second).
8. Keep files small and modules focused. Prefer boring, well-known solutions.
9. Update `docs/` when you change architecture, and `docs/CHANGELOG.md` after every task.
10. If the task is unclear or conflicts with the docs, stop and write the question in the PR instead of guessing.

## Skills
Project skills live in `.agents/skills/`. Use `forge-design` for any UI work, `forge-persona` for anything touching the system prompt, `forge-sandbox` for sandbox tools/images, `forge-file-format` when adding file support. Use ECC skills for TDD, review and security; use `$ponytail` for small fixes.
