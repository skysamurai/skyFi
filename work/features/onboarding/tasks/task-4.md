---
status: planned
depends_on: [1, 2, 3]
wave: 2
skills: [code-writing]
verify: bash
reviewers: [code-reviewer, test-reviewer]
---

# Task 4: OnboardingManager + Onboarding.scene

## Required Skills

Перед выполнением задачи загрузи:
- `/skill:code-writing` — [skills/code-writing/SKILL.md](~/.claude/skills/code-writing/SKILL.md)

## Description

Создать `OnboardingManager` — Cocos Component, управляющий 4-экранной визуальной новеллой: прогрессия экранов, typewriter-эффект, skip, roll баланса. Чистая логика `_ensureBalance()` выносится в тестируемый хелпер. Сцена создаётся в Cocos Editor с деревом нод.

## What to do

1. Создать `game/assets/scripts/managers/OnboardingManager.ts` (extends Cocos `Component`) с полями, методами и typewriter-логикой согласно tech-spec.

2. Создать `tests/unit/OnboardingManager.test.ts` — unit-тесты для `_ensureBalance()` логики (без Cocos окружения).

3. Создать `game/assets/scenes/Onboarding.scene` в Cocos Editor с деревом нод и привязкой `@property`.

## TDD Anchor

Тесты для `_ensureBalance()` — написать ДО реализации, убедиться что падают.

- `tests/unit/OnboardingManager.test.ts::_ensureBalance::does not roll before screen 3` — `_rolledBalance === 0` до вызова `_ensureBalance`
- `tests/unit/OnboardingManager.test.ts::_ensureBalance::calls generateStartingBalance when balance is zero` — вызывает `generateStartingBalance` если `_rolledBalance === 0`
- `tests/unit/OnboardingManager.test.ts::_ensureBalance::does not re-roll when balance already set` — НЕ вызывает `generateStartingBalance` если `_rolledBalance !== 0`
- `tests/unit/OnboardingManager.test.ts::onSkip::rolls balance when called before screen 3` — Skip до Screen 3 → `_ensureBalance` вызывается
- `tests/unit/OnboardingManager.test.ts::onSkip::does not re-roll when called after screen 3` — Skip после Screen 3 → `generateStartingBalance` не вызывается повторно

## Acceptance Criteria

- [ ] 5 unit-тестов `_ensureBalance` проходят
- [ ] `npm test` без ошибок
- [ ] Вручную в Cocos Preview: 4 экрана в порядке (House Exterior → Father's Room → Sale Notification → Exit to Space)
- [ ] Typewriter: текст появляется посимвольно; тап ускоряет; повторный тап — следующий экран
- [ ] Screen 3: `BalanceLabel` показывает число в формате "X XXX XXX KK"
- [ ] Screen 4: `AdvanceButton` скрыта во время анимации; появляется после завершения
- [ ] `SkipButton` видна на всех 4 экранах; нажатие → `director.loadScene('CharacterCreation', null, { balance })`

## Context Files

- [decisions.md](../decisions.md)
- [user-spec.md](../user-spec.md) — Screen 1–4, skip behavior
- [tech-spec.md](../tech-spec.md) — Decision 1 (одна сцена), Decision 3, OnboardingManager design
- [Types.ts](../../../../game/assets/scripts/utils/Types.ts) — `OnboardingScreenConfig`, `OnboardingState`, `BALANCE_MIN`, `BALANCE_MAX`
- [GameMath.ts](../../../../game/assets/scripts/utils/GameMath.ts) — `generateStartingBalance()`
- [SaveManager.ts](../../../../game/assets/scripts/managers/SaveManager.ts) — интерфейс (не используется напрямую в этой задаче)
- [GameMath.test.ts](../../../../tests/unit/GameMath.test.ts) — паттерн Jest моков
- [project.md](../../../../.claude/skills/project-knowledge/references/project.md)
- [architecture.md](../../../../.claude/skills/project-knowledge/references/architecture.md)
- [patterns.md](../../../../.claude/skills/project-knowledge/references/patterns.md)

## Verification Steps

- Шаг 1: `npm test -- --testPathPattern=OnboardingManager` — 5 тестов проходят
- Шаг 2: `npm run typecheck` — нет ошибок
- Шаг 3: Открыть Onboarding.scene в Cocos Preview → пройти все 4 экрана вручную
- Шаг 4: Нажать Skip на Screen 2 → убедиться что переходит на CharacterCreation

## Details

**Files:**
- `game/assets/scripts/managers/OnboardingManager.ts` — новый файл
- `tests/unit/OnboardingManager.test.ts` — новый файл
- `game/assets/scenes/Onboarding.scene` — создаётся в Cocos Editor

**Dependencies:** Task 1 (Types, `OnboardingScreenConfig`), Task 2 (SaveManager), Task 3 (`generateStartingBalance`).

**Edge cases:**
- `_ensureBalance()` вызывается и на Screen 3, и при Skip — но `generateStartingBalance` только если `_rolledBalance === 0`
- Если Skip нажат ДО Screen 3, баланс ещё не задан → `_ensureBalance()` роллит его

**Implementation hints:**
- Дерево нод: `Root` (OnboardingManager) → `Background` (Sprite), `TextLabel` (Label), `SkipButton` (Button), `AdvanceButton` (Button, `active=false`), `BalanceLabel` (Label, `active=false`)
- Typewriter: Cocos `this.schedule(callback, TYPEWRITER_INTERVAL_MS / 1000)`, скорость 30 мс/символ
- Форматирование баланса: `balance.toLocaleString('ru-RU')` → `"1 000 000"`
- Мок в тестах: `jest.mock('@scripts/utils/GameMath', () => ({ generateStartingBalance: jest.fn().mockReturnValue(1_000_000) }))`
- `_ensureBalance()` — сделать `public` только для тестируемости; в продовом коде вызывается только внутренне

## Reviewers

- **code-reviewer** → `logs/working/task-4/code-reviewer-1.json`
- **test-reviewer** → `logs/working/task-4/test-reviewer-1.json`

## Post-completion

- [ ] Записать краткий отчёт в decisions.md (Summary, ревью ссылки)
- [ ] Если отклонились от спека — описать отклонение и причину
- [ ] Обновить user-spec/tech-spec если что-то изменилось
