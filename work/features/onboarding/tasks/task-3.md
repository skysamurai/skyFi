---
status: planned
depends_on: []
wave: 1
skills: [code-writing]
verify: bash
reviewers: [code-reviewer, test-reviewer]
---

# Task 3: generateStartingBalance

## Required Skills

Перед выполнением задачи загрузи:
- `/skill:code-writing` — [skills/code-writing/SKILL.md](~/.claude/skills/code-writing/SKILL.md)

## Description

Добавить функцию `generateStartingBalance()` в существующий `GameMath.ts` и расширить тестовый файл. Функция используется в OnboardingManager (Screen 3 и Skip) и CharacterCreationController (partial-save путь). Зависит от констант из Task 1 — выполнять параллельно, временные константы допустимы.

## What to do

1. В `game/assets/scripts/utils/GameMath.ts` добавить экспортируемую функцию `generateStartingBalance(): number` — импортирует `BALANCE_MIN` и `BALANCE_MAX` из `./Types`.

2. В `tests/unit/GameMath.test.ts` добавить новый `describe('generateStartingBalance')` блок с двумя тестами.

## TDD Anchor

Добавить в существующий тест-файл новый `describe` блок ДО реализации функции.

- `tests/unit/GameMath.test.ts::generateStartingBalance::returns value within range` — 1000 прогонов, каждый `>= BALANCE_MIN && <= BALANCE_MAX`
- `tests/unit/GameMath.test.ts::generateStartingBalance::returns integer` — `Number.isInteger(result)` → true

## Acceptance Criteria

- [ ] `generateStartingBalance()` экспортируется из `GameMath.ts`
- [ ] Тест 1000 прогонов проходит: каждый результат в диапазоне [800 000, 2 000 000]
- [ ] Тест на целое число проходит
- [ ] Все ранее существующие тесты `GameMath.test.ts` не сломаны
- [ ] `npm run typecheck` без ошибок

## Context Files

- [decisions.md](../decisions.md)
- [user-spec.md](../user-spec.md) — диапазон баланса 800 000–2 000 000
- [tech-spec.md](../tech-spec.md) — Task 3, Decision 3
- [GameMath.ts](../../../../game/assets/scripts/utils/GameMath.ts) — существующие функции
- [GameMath.test.ts](../../../../tests/unit/GameMath.test.ts) — существующие тесты, паттерн
- [Types.ts](../../../../game/assets/scripts/utils/Types.ts) — `BALANCE_MIN`, `BALANCE_MAX` (из Task 1)
- [project.md](../../../../.claude/skills/project-knowledge/references/project.md)
- [architecture.md](../../../../.claude/skills/project-knowledge/references/architecture.md)
- [patterns.md](../../../../.claude/skills/project-knowledge/references/patterns.md)

## Verification Steps

- Шаг 1: `npm test -- --testPathPattern=GameMath` — все тесты проходят включая новые
- Шаг 2: `npm run typecheck` — нет ошибок

## Details

**Files:**
- `game/assets/scripts/utils/GameMath.ts` — добавить одну функцию в конец файла
- `tests/unit/GameMath.test.ts` — добавить один `describe` блок в конец файла

**Dependencies:** `BALANCE_MIN`, `BALANCE_MAX` из `Types.ts` (Task 1). Если Task 1 ещё не выполнена — определить локально в `GameMath.ts` как `const BALANCE_MIN = 800_000; const BALANCE_MAX = 2_000_000;` и заменить на импорт после выполнения Task 1.

**Edge cases:** диапазон включительный — `[800_000, 2_000_000]`, оба значения допустимы как результат.

**Implementation hints:** `Math.floor(Math.random() * (BALANCE_MAX - BALANCE_MIN + 1)) + BALANCE_MIN`

## Reviewers

- **code-reviewer** → `logs/working/task-3/code-reviewer-1.json`
- **test-reviewer** → `logs/working/task-3/test-reviewer-1.json`

## Post-completion

- [ ] Записать краткий отчёт в decisions.md (Summary, ревью ссылки)
- [ ] Если отклонились от спека — описать отклонение и причину
- [ ] Обновить user-spec/tech-spec если что-то изменилось
