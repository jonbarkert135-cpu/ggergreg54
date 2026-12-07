# Changelog

## 2026-12-07 · Фаза 00 — каркас репозитория
- Монорепо pnpm + Turborepo: apps/web, apps/agent, packages/{db,shared,llm,sandbox,persona}, evals/, infra/.
- Бренд и дизайн-токены в packages/shared (brand.ts, tokens.ts); env-валидация zod (env.ts).
- infra/docker-compose.yml: Postgres 16, Redis 7, MinIO + автосоздание бакета.
- CI GitHub Actions (.github/workflows/ci.yml), скиллы .agents/skills/*, docs/DECISIONS.md (ADR-лайт).
