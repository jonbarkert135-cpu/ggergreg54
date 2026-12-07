# Фаза 00. Основа репозитория (8)

Перед каждым промптом Codex уже читает AGENTS.md. Промпты давать по одному.

### P-0001 · Монорепо
Создай pnpm + Turborepo монорепо по структуре из `docs/04_architecture.md`: `apps/web`, `apps/agent`, `packages/{db,shared,llm,sandbox,persona}`, `evals/`, `infra/`. TypeScript strict, общий `tsconfig.base.json`, ESLint + Prettier, скрипты `dev/build/lint/typecheck/test` в корне.
Готово, когда: `pnpm install && pnpm build && pnpm lint && pnpm typecheck` проходят на пустых пакетах.

### P-0002 · Локальная инфраструктура
`infra/docker-compose.yml`: PostgreSQL 16, Redis 7, MinIO (с автосозданием бакета). Healthchecks. `.env.example` в корне (уже есть, дополни). Скрипт `pnpm infra:up` / `infra:down`.
Готово, когда: `pnpm infra:up` поднимает всё, healthchecks зелёные, README раздел «Локальный запуск» за 5 команд.

### P-0003 · Бренд в одном месте
`packages/shared/src/brand.ts`: имя продукта, компания, слоган, ссылки, читается из env `BRAND_NAME` с дефолтом. Дизайн-токены из `docs/06_design.md` в `packages/shared/src/tokens.ts` и как CSS-переменные.
Готово, когда: смена `BRAND_NAME` меняет имя везде; grep по "Forge" в apps/ находит 0 вхождений вне brand.ts.

### P-0004 · Конфиг и валидация env
Пакет `packages/shared/src/env.ts` на zod: каждое приложение валидирует свои переменные при старте и падает с понятной ошибкой, если чего-то нет.
Готово, когда: запуск без `DEEPSEEK_API_KEY` даёт одну ясную строку ошибки; тест на схему.

### P-0005 · Проектные скиллы
Создай в `.agents/skills/` четыре скилла (SKILL.md с name и description, коротко, по делу): `forge-design` (токены, правила UI из docs/06), `forge-persona` (как менять промпт и гонять evals), `forge-sandbox` (как добавить инструмент или пакет в образ), `forge-file-format` (чек-лист добавления формата). Пока заготовки, будешь дополнять в соответствующих фазах.
Готово, когда: Codex видит скиллы (`/skills` или аналог), каждый < 150 строк.

### P-0006 · CI
GitHub Actions: на PR запускаются install, lint, typecheck, unit-тесты с Postgres и Redis в services. Кэш pnpm.
Готово, когда: тестовый PR проходит CI, время < 6 минут.

### P-0007 · Логирование и ошибки
Общий логгер (pino) с request id, уровни из env. Единый формат ошибок API: `{ error: { code, message, requestId } }`. Никогда не логировать тело сообщений пользователя и ключи на уровне info.
Готово, когда: тест проверяет, что ключи и пароли маскируются в логах.

### P-0008 · Документ решений
`docs/DECISIONS.md` (ADR-лайт): запиши решения из docs/04 (своё вместо форка, TS везде, E2B, Drizzle, Postgres сразу, email-вход до OAuth). Формат: решение, почему, что заставит пересмотреть.
Готово, когда: файл есть, ссылка из README.
