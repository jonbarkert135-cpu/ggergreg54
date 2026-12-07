# Forge

AI-ассистент в браузере (как ChatGPT/Claude) на DeepSeek, с персональной Linux-песочницей для работы с файлами любого формата. Рабочее кодовое имя; меняется через `BRAND_NAME` (`packages/shared/src/brand.ts`).

## Структура
```
apps/web        Next.js (App Router), Tailwind, shadcn/ui — фронтенд
apps/agent      Fastify: агентный цикл, SSE-стриминг
packages/db     Drizzle + PostgreSQL (схема, миграции)
packages/shared бренд, дизайн-токены, zod-валидация env
packages/llm    провайдеры моделей (DeepSeek, OpenAI-compatible)
packages/sandbox SandboxProvider + E2B, шаблон образа
packages/persona системный промпт и стиль (версии)
evals/          тесты качества ответов
infra/          docker-compose (Postgres, Redis, MinIO), деплой
docs/           продукт, архитектура, дизайн, экономика, DECISIONS.md
persona/        манера речи: тесты, анализ, промпт v0, оценка
prompts/        154 промпта для Codex по фазам (начать с prompts/INDEX.md)
.agents/skills/ скиллы проекта для Codex
```

## Быстрый старт (локально)
Требуются Node ≥ 20, pnpm (corepack enable), Docker.

```bash
cp .env.example .env               # 1. заполни DEEPSEEK_API_KEY, E2B_API_KEY
pnpm install                       # 2. зависимости
pnpm infra:up                      # 3. Postgres 16 + Redis 7 + MinIO (healthchecks)
pnpm db:migrate                    # 4. миграции (когда появится схема, фаза 02)
pnpm dev                           # 5. web :3000 + agent :3001
```

Остановка инфраструктуры: `pnpm infra:down`.

## Команды
`pnpm build` · `pnpm lint` · `pnpm typecheck` · `pnpm test` · `pnpm format`

## Как работать над проектом
1. Правила для агента — `AGENTS.md` (Codex читает его перед каждой задачей).
2. Промпты из `prompts/` давать строго по номерам: один промпт = одна ветка = один PR.
3. Решения по стеку зафиксированы в `docs/DECISIONS.md`, история задач — `docs/CHANGELOG.md`.
4. Если Codex застрял — `prompts/99_recovery.md`.

## Статус
Фаза 00 (каркас репозитория) готова: структура, конфиги, инфраструктура, CI. Далее — фазы по `prompts/INDEX.md`.
