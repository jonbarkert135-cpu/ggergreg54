# Скиллы для Codex

Codex читает `AGENTS.md` в корне репо всегда, а скиллы (папки с `SKILL.md`) из `.agents/skills/` подгружает по необходимости (документация Codex: learn.chatgpt.com/docs/build-skills).

## 1. ECC (Everything Claude Code), github.com/affaan-m/ECC
72 агента, 328 скиллов, есть родной путь для Codex (`.codex-plugin/`, `AGENTS.md`-установка). Ставить выборочно, примерно 10-15 скиллов:
- tdd-workflow, code-review, security-review, architecture / planning
- frontend и backend паттерны для TypeScript, Next.js, Postgres
- e2e-тесты (Playwright), build-fix (починка сборки)
Как: следуй `.codex-plugin/README.md` в их репо, затем удали из `.agents/skills/` всё, что не про наш стек.

## 2. Ponytail, github.com/DietrichGebert/ponytail
Один промпт «ленивого режима»: минимум нового кода, честно называет пропущенное и риски, но не трогает безопасность и валидацию.
```
codex plugin marketplace add DietrichGebert/ponytail
codex plugin add ponytail@ponytail
```
Потом в Codex `/hooks`, просмотреть и разрешить два хука. Использовать `$ponytail` для багфиксов и мелких правок (фазы 11-13), не для больших новых фаз.

## 3. Свои скиллы проекта (Codex создаст их в P-0005)
- `forge-design`: дизайн-токены и правила интерфейса
- `forge-persona`: как менять системный промпт и прогонять оценку стиля
- `forge-sandbox`: как добавлять инструмент или пакет в образ
- `forge-file-format`: шаблон добавления нового формата файла

## 4. Полезно поставить ещё
- Playwright MCP или Chrome DevTools MCP (ECC ставит его по умолчанию): Codex сам смотрит, как выглядит интерфейс.
- Context7 MCP: свежая документация библиотек (Next.js, Drizzle, E2B).

## Безопасность
Только официальные репо. Хуки (hooks) это код, который запускается на твоём компьютере: перед «доверять» прочитай, что они делают, или дай прочитать Codex.
